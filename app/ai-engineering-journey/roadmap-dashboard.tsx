"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { User } from "firebase/auth";
import {
  configuredAdminEmail,
  formatFirebaseError,
  isAuthorizedAdmin,
  isFirebaseConfigured,
  savePublicRoadmapProgress,
  signInAdminWithEmail,
  signInAdminWithGoogle,
  signOutAdmin,
  subscribeToAuth,
  subscribeToPublicRoadmap,
} from "../lib/firebase-roadmap";
import rawData from "./roadmap-data.json";
import type {
  RoadmapBlock,
  RoadmapCategory,
  RoadmapDataset,
  RoadmapProgressPayload,
  RoadmapSection,
  RoadmapSubtopic,
  RoadmapTask,
} from "./roadmap-types";

const DATASET = rawData as RoadmapDataset;
const CORE_PHASES = DATASET.sections.filter((section) => section.kind === "core-phase");
const EXTRA_SECTIONS = DATASET.sections.filter((section) => section.kind !== "core-phase");
const ALL_VALID_TASK_IDS = new Set<number>(
  DATASET.sections.flatMap((section) => section.taskIds),
);

type SyncStatus = "unconfigured" | "loading" | "live" | "error";
type SaveStatus = "idle" | "saving" | "saved" | "error";

function countDone(taskIds: number[], completed: Set<number>): number {
  let done = 0;
  for (let i = 0; i < taskIds.length; i += 1) {
    if (completed.has(taskIds[i])) done += 1;
  }
  return done;
}

function formatPercent(done: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

function formatUpdatedAt(date: Date | null): string {
  if (!date) return "No updates recorded yet";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function renderRichBlock(block: RoadmapBlock, key: string) {
  if (block.type === "paragraph") {
    return (
      <p
        key={key}
        className="roadmap-prose__p"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />
    );
  }

  if (block.type === "blockquote") {
    return (
      <blockquote
        key={key}
        className="roadmap-prose__quote"
        dangerouslySetInnerHTML={{ __html: block.html }}
      />
    );
  }

  if (block.type === "table") {
    return (
      <div key={key} className="roadmap-table-wrap">
        <table className="roadmap-table">
          <thead>
            <tr>
              {block.headers.map((header, idx) => (
                <th key={`${key}-h-${idx}`}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rIdx) => (
              <tr key={`${key}-r-${rIdx}`}>
                {row.map((cell, cIdx) => (
                  <td key={`${key}-r-${rIdx}-c-${cIdx}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === "list") {
    const ListTag = block.ordered ? "ol" : "ul";
    return (
      <ListTag key={key} className="roadmap-prose__list">
        {block.items.map((item, idx) => (
          <li key={`${key}-li-${idx}`} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ListTag>
    );
  }

  return null;
}

function blockMatchesQuery(block: RoadmapBlock, query: string): boolean {
  if (!query) return true;
  if (block.type === "tasks") {
    return block.items.some((item) => item.text.toLowerCase().includes(query));
  }
  if (block.type === "paragraph" || block.type === "blockquote") {
    return block.text.toLowerCase().includes(query);
  }
  if (block.type === "table") {
    return (
      block.headers.some((h) => h.toLowerCase().includes(query)) ||
      block.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(query)))
    );
  }
  return block.items.some((item) => item.toLowerCase().includes(query));
}

function sectionBadge(section: RoadmapSection): string {
  if (section.kind === "core-phase") return `PHASE ${String(section.number).padStart(2, "0")}`;
  if (section.kind === "interview-phase") return `PHASE ${section.number}`;
  if (section.number !== null) return `PART ${section.number}`;
  return "GOAL";
}

function sectionNavLabel(section: RoadmapSection): string {
  if (section.kind === "core-phase" || section.kind === "interview-phase") {
    return `Phase ${section.number}`;
  }
  if (section.number !== null) return `Part ${section.number}`;
  return "Career Target";
}

export function RoadmapDashboard() {
  const firebaseReady = isFirebaseConfigured();

  const [completedIds, setCompletedIds] = useState<Set<number>>(() => new Set());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(firebaseReady ? "loading" : "unconfigured");
  const [syncError, setSyncError] = useState<string>("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [lastUpdatedBy, setLastUpdatedBy] = useState<string | null>(null);
  const [hasRemoteDoc, setHasRemoteDoc] = useState<boolean>(false);
  const [retryCounter, setRetryCounter] = useState(0);

  const [user, setUser] = useState<User | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveMessage, setSaveMessage] = useState<string>("");

  const [activeSectionId, setActiveSectionId] = useState<string>(CORE_PHASES[0]?.id ?? DATASET.sections[0].id);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(() => {
    const first = CORE_PHASES[0];
    return new Set(first?.categories.slice(0, 2).map((c) => c.id) ?? []);
  });
  const [expandedSubtopics, setExpandedSubtopics] = useState<Set<string>>(() => {
    const firstCat = CORE_PHASES[0]?.categories[0];
    return new Set(firstCat?.subtopics.slice(0, 1).map((s) => s.id) ?? []);
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [searchScope, setSearchScope] = useState<"active" | "all">("all");
  const [showOverview, setShowOverview] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>("");

  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [emailInput, setEmailInput] = useState(configuredAdminEmail);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const detailRef = useRef<HTMLElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const authDialogRef = useRef<HTMLDialogElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const canEdit = firebaseReady && isAuthorizedAdmin(user);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(""), 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Subscribe to Firebase Authentication state
  useEffect(() => {
    if (!firebaseReady) return undefined;
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
    });
    return () => {
      unsubscribe?.();
    };
  }, [firebaseReady]);

  // Subscribe to real-time public progress in Firestore
  useEffect(() => {
    if (!firebaseReady) {
      setSyncStatus("unconfigured");
      return undefined;
    }

    setSyncStatus("loading");
    setSyncError("");

    const unsubscribe = subscribeToPublicRoadmap(
      (snapshot) => {
        setCompletedIds(new Set(snapshot.completedTaskIds));
        setLastUpdated(snapshot.updatedAt);
        setLastUpdatedBy(snapshot.updatedBy);
        setHasRemoteDoc(snapshot.exists);
        setSyncStatus("live");
        setSyncError("");
      },
      (message) => {
        setSyncStatus("error");
        setSyncError(message);
      },
    );

    return () => {
      unsubscribe?.();
    };
  }, [firebaseReady, retryCounter]);

  // Sync native <dialog> element open state
  useEffect(() => {
    const dialog = authDialogRef.current;
    if (!dialog) return;
    if (authDialogOpen && !dialog.open) {
      dialog.showModal();
    } else if (!authDialogOpen && dialog.open) {
      dialog.close();
    }
  }, [authDialogOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Overall dynamic stats
  const totalDone = useMemo(() => countDone(Array.from(ALL_VALID_TASK_IDS), completedIds), [completedIds]);
  const totalPercent = formatPercent(totalDone, DATASET.totalTasks);

  const corePhaseStats = useMemo(
    () =>
      CORE_PHASES.map((phase) => {
        const total = phase.taskIds.length;
        const done = countDone(phase.taskIds, completedIds);
        const remaining = total - done;
        const percent = formatPercent(done, total);
        return { phase, total, done, remaining, percent, complete: total > 0 && done === total };
      }),
    [completedIds],
  );

  const completedCorePhases = corePhaseStats.filter((item) => item.complete).length;
  const currentPhase =
    corePhaseStats.find((item) => !item.complete)?.phase ?? CORE_PHASES[CORE_PHASES.length - 1] ?? null;

  const activeSectionIndex = DATASET.sections.findIndex((s) => s.id === activeSectionId);
  const activeSection = DATASET.sections[activeSectionIndex] ?? DATASET.sections[0];

  const persistToFirestore = useCallback(
    async (nextSet: Set<number>, successLabel?: string) => {
      if (!user || !canEdit) {
        showToast("Sign in as the authorized administrator to modify official public progress.");
        return;
      }

      const previous = new Set(completedIds);
      setCompletedIds(nextSet);
      setSaveStatus("saving");
      setSaveMessage("Syncing to Firestore…");

      try {
        await savePublicRoadmapProgress(Array.from(nextSet), user);
        setSaveStatus("saved");
        setSaveMessage("Synced live to public dashboard.");
        if (successLabel) showToast(successLabel);
      } catch (error) {
        setCompletedIds(previous);
        const message = formatFirebaseError(error);
        setSaveStatus("error");
        setSaveMessage(message);
        showToast(message);
      }
    },
    [canEdit, completedIds, showToast, user],
  );

  const handleToggleTask = useCallback(
    (taskId: number) => {
      if (!canEdit) {
        showToast(
          firebaseReady
            ? "Public view is read-only. Click Admin sign in to update official progress."
            : "Live updates require Firebase setup. See FIREBASE_SETUP.md to enable admin sync.",
        );
        return;
      }

      const next = new Set(completedIds);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      void persistToFirestore(next);
    },
    [canEdit, completedIds, firebaseReady, persistToFirestore, showToast],
  );

  const openPhase = useCallback((sectionId: string, scroll = true) => {
    setActiveSectionId(sectionId);
    const target = DATASET.sections.find((s) => s.id === sectionId);
    if (target) {
      setExpandedCategories(new Set(target.categories.map((cat) => cat.id)));
      const subIds = target.categories.flatMap((cat) => cat.subtopics.map((sub) => sub.id));
      setExpandedSubtopics(new Set(subIds));
    }
    if (scroll) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  const toggleCategory = useCallback((id: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSubtopic = useCallback((id: string) => {
    setExpandedSubtopics((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const expandAllActive = useCallback(() => {
    setExpandedCategories(new Set(activeSection.categories.map((cat) => cat.id)));
    setExpandedSubtopics(
      new Set(activeSection.categories.flatMap((cat) => cat.subtopics.map((sub) => sub.id))),
    );
  }, [activeSection]);

  const collapseAllActive = useCallback(() => {
    setExpandedCategories(new Set());
    setExpandedSubtopics(new Set());
  }, []);

  // Filtered sections when searching
  const visibleSections = useMemo(() => {
    if (!normalizedQuery) return [activeSection];
    return searchScope === "all" ? DATASET.sections : [activeSection];
  }, [activeSection, normalizedQuery, searchScope]);

  const searchStats = useMemo(() => {
    if (!normalizedQuery) return { sections: 0, tasks: 0 };
    let matchingSections = 0;
    let matchingTasks = 0;
    for (const section of visibleSections) {
      let sectionHit = false;
      for (const cat of section.categories) {
        for (const block of cat.blocks) {
          if (block.type === "tasks") {
            const count = block.items.filter((t) => t.text.toLowerCase().includes(normalizedQuery)).length;
            matchingTasks += count;
            if (count > 0) sectionHit = true;
          }
        }
        for (const sub of cat.subtopics) {
          for (const block of sub.blocks) {
            if (block.type === "tasks") {
              const count = block.items.filter((t) => t.text.toLowerCase().includes(normalizedQuery)).length;
              matchingTasks += count;
              if (count > 0) sectionHit = true;
            }
          }
        }
      }
      if (sectionHit) matchingSections += 1;
    }
    return { sections: matchingSections, tasks: matchingTasks };
  }, [normalizedQuery, visibleSections]);

  // Export progress JSON (exact format compatible with original HTML checklist)
  const handleExport = useCallback(() => {
    const payload: RoadmapProgressPayload = {
      format: "ai-engineering-roadmap-progress-v1",
      exportedAt: new Date().toISOString(),
      totalTasks: DATASET.totalTasks,
      completedTaskIds: Array.from(completedIds).sort((a, b) => a - b),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-roadmap-progress.json";
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${payload.completedTaskIds.length.toLocaleString()} completed items.`);
  }, [completedIds, showToast]);

  const handleImportTrigger = useCallback(() => {
    if (!canEdit) {
      showToast(
        firebaseReady
          ? "Only the signed-in administrator can import official public progress."
          : "Configure Firebase first to import and publish official progress.",
      );
      return;
    }
    importInputRef.current?.click();
  }, [canEdit, firebaseReady, showToast]);

  const handleImportFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text()) as Partial<RoadmapProgressPayload>;
        if (
          parsed.format !== "ai-engineering-roadmap-progress-v1" ||
          !Array.isArray(parsed.completedTaskIds)
        ) {
          throw new Error("Invalid format");
        }
        const validIds = parsed.completedTaskIds
          .map((value) => Number(value))
          .filter((value) => Number.isInteger(value) && ALL_VALID_TASK_IDS.has(value));
        const nextSet = new Set(validIds);
        await persistToFirestore(
          nextSet,
          `Imported and synced ${nextSet.size.toLocaleString()} completed items.`,
        );
      } catch {
        showToast("Could not import this file. Choose an exported AI roadmap progress JSON file.");
      } finally {
        if (importInputRef.current) importInputRef.current.value = "";
      }
    },
    [persistToFirestore, showToast],
  );

  const handleReset = useCallback(() => {
    if (!canEdit) {
      showToast("Only the signed-in administrator can reset official public progress.");
      return;
    }
    const confirmed = window.confirm(
      "Reset all official roadmap checkboxes for everyone viewing this public dashboard?",
    );
    if (!confirmed) return;
    void persistToFirestore(new Set(), "All checks cleared and synced to Firestore.");
  }, [canEdit, persistToFirestore, showToast]);

  const handleEmailSignIn = async (event: FormEvent) => {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    try {
      const signedInUser = await signInAdminWithEmail(emailInput, passwordInput);
      setPasswordInput("");
      setAuthDialogOpen(false);
      if (isAuthorizedAdmin(signedInUser)) {
        showToast("Administrator mode enabled. Changes sync live to Firestore.");
      } else {
        showToast("Signed in, but this account is not authorized for official writes.");
      }
    } catch (error) {
      setAuthError(formatFirebaseError(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      const signedInUser = await signInAdminWithGoogle();
      setAuthDialogOpen(false);
      if (isAuthorizedAdmin(signedInUser)) {
        showToast("Administrator mode enabled. Changes sync live to Firestore.");
      } else {
        showToast("Signed in, but this account is not authorized for official writes.");
      }
    } catch (error) {
      setAuthError(formatFirebaseError(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutAdmin();
      setSaveStatus("idle");
      setSaveMessage("");
      showToast("Signed out. Switched back to public read-only mode.");
    } catch (error) {
      showToast(formatFirebaseError(error));
    }
  };

  const renderTaskItem = (task: RoadmapTask) => {
    const checked = completedIds.has(task.id);
    return (
      <li key={task.id} className={`roadmap-task${checked ? " is-done" : ""}`}>
        <label
          className="roadmap-task__label"
          htmlFor={`roadmap-task-${task.id}`}
          onClick={(event) => {
            if (canEdit) return;
            const target = event.target as HTMLElement;
            if (target.closest("a")) return;
            event.preventDefault();
            handleToggleTask(task.id);
          }}
        >
          <input
            id={`roadmap-task-${task.id}`}
            type="checkbox"
            className="roadmap-task__checkbox"
            checked={checked}
            disabled={!canEdit}
            onChange={() => handleToggleTask(task.id)}
            aria-label={`Task ${task.id}: ${task.text}`}
          />
          <span
            className="roadmap-task__text"
            dangerouslySetInnerHTML={{ __html: task.html }}
          />
        </label>
      </li>
    );
  };

  const renderBlockList = (blocks: RoadmapBlock[], keyPrefix: string) => {
    return blocks.map((block, idx) => {
      if (normalizedQuery && !blockMatchesQuery(block, normalizedQuery)) return null;
      if (block.type === "tasks") {
        const items = normalizedQuery
          ? block.items.filter((task) => task.text.toLowerCase().includes(normalizedQuery))
          : block.items;
        if (items.length === 0) return null;
        return (
          <ul key={`${keyPrefix}-t-${idx}`} className="roadmap-task-list">
            {items.map(renderTaskItem)}
          </ul>
        );
      }
      return renderRichBlock(block, `${keyPrefix}-b-${idx}`);
    });
  };

  const renderSubtopic = (sub: RoadmapSubtopic) => {
    const total = sub.taskIds.length;
    const done = countDone(sub.taskIds, completedIds);
    const hasSearchMatch =
      !normalizedQuery ||
      sub.title.toLowerCase().includes(normalizedQuery) ||
      sub.blocks.some((b) => blockMatchesQuery(b, normalizedQuery));

    if (!hasSearchMatch) return null;

    const isOpen = normalizedQuery ? true : expandedSubtopics.has(sub.id);

    if (!sub.title) {
      return (
        <div key={sub.id} className="roadmap-subtopic__direct">
          {renderBlockList(sub.blocks, sub.id)}
        </div>
      );
    }

    return (
      <div key={sub.id} className={`roadmap-subtopic${isOpen ? " is-open" : ""}`}>
        <button
          type="button"
          className="roadmap-subtopic__toggle"
          aria-expanded={isOpen}
          aria-controls={`roadmap-sub-panel-${sub.id}`}
          onClick={() => toggleSubtopic(sub.id)}
        >
          <span className="roadmap-subtopic__title">{sub.title}</span>
          <span className="roadmap-subtopic__meta">
            {total > 0 ? (
              <span className="roadmap-chip">{done} / {total}</span>
            ) : null}
            <span className="roadmap-chevron" aria-hidden="true">{isOpen ? "−" : "+"}</span>
          </span>
        </button>
        {isOpen ? (
          <div id={`roadmap-sub-panel-${sub.id}`} className="roadmap-subtopic__body">
            {renderBlockList(sub.blocks, sub.id)}
          </div>
        ) : null}
      </div>
    );
  };

  const renderCategory = (cat: RoadmapCategory) => {
    const total = cat.taskIds.length;
    const done = countDone(cat.taskIds, completedIds);
    const pct = formatPercent(done, total);

    const hasSearchMatch =
      !normalizedQuery ||
      cat.title.toLowerCase().includes(normalizedQuery) ||
      cat.blocks.some((b) => blockMatchesQuery(b, normalizedQuery)) ||
      cat.subtopics.some(
        (sub) =>
          sub.title.toLowerCase().includes(normalizedQuery) ||
          sub.blocks.some((b) => blockMatchesQuery(b, normalizedQuery)),
      );

    if (!hasSearchMatch) return null;

    const isOpen = normalizedQuery ? true : expandedCategories.has(cat.id);

    if (!cat.title) {
      return (
        <div key={cat.id} className="roadmap-category__direct">
          {renderBlockList(cat.blocks, cat.id)}
          {cat.subtopics.map(renderSubtopic)}
        </div>
      );
    }

    return (
      <div key={cat.id} className={`roadmap-category${isOpen ? " is-open" : ""}`}>
        <button
          type="button"
          className="roadmap-category__toggle"
          aria-expanded={isOpen}
          aria-controls={`roadmap-cat-panel-${cat.id}`}
          onClick={() => toggleCategory(cat.id)}
        >
          <span className="roadmap-category__heading">
            <span className="roadmap-category__title">{cat.title}</span>
            {total > 0 ? (
              <span className="roadmap-category__progress-inline">
                <span className="roadmap-mini-bar" aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </span>
                <span>{done} / {total} · {pct}%</span>
              </span>
            ) : null}
          </span>
          <span className="roadmap-chevron" aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>

        {isOpen ? (
          <div id={`roadmap-cat-panel-${cat.id}`} className="roadmap-category__body">
            {renderBlockList(cat.blocks, cat.id)}
            {cat.subtopics.map(renderSubtopic)}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <div className="roadmap-page">
      {/* A. Hero section */}
      <section className="roadmap-hero" aria-labelledby="roadmap-hero-title">
        <div className="page-width roadmap-hero__inner">
          <div className="roadmap-hero__copy">
            <p className="eyebrow">AI Engineer · Learning Tracker</p>
            <h2 id="roadmap-hero-title" className="roadmap-hero__title">
              AI Engineering <em>Journey</em>
            </h2>
            <p className="roadmap-hero__subtitle">
              My journey from programming fundamentals to advanced AI engineering.
            </p>
            <p className="roadmap-hero__description">
              A complete, public learning curriculum covering programming, CS foundations, math, data engineering, machine learning, deep learning, LLMs, RAG, AI agents, MLOps, and distributed AI systems—tracked transparently topic by topic.
            </p>
            <div className="roadmap-hero__meta">
              <span className="roadmap-badge roadmap-badge--accent">Career direction: AI Engineer</span>
              <span className="roadmap-badge">Beginner → Intermediate → Advanced → Expert</span>
              <span className="roadmap-badge">FAANG + Fortune 500</span>
            </div>
            <div className="roadmap-hero__actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => openPhase(activeSectionId, true)}
              >
                Explore roadmap <span aria-hidden="true">↓</span>
              </button>
              <button
                type="button"
                className="button button--secondary"
                aria-expanded={showOverview}
                onClick={() => setShowOverview((prev) => !prev)}
              >
                {showOverview ? "Hide full guide" : "How to follow this roadmap"}
              </button>
            </div>
          </div>

          {/* Study commitment cards from original roadmap */}
          <div className="roadmap-metrics-grid" aria-label="Recommended study commitment">
            {DATASET.studyMetrics.map((metric) => (
              <div key={metric.label} className="roadmap-metric-card">
                <span className="roadmap-metric-card__value">{metric.value}</span>
                <span className="roadmap-metric-card__label">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Full preserved intro guide, blockquote, levels table & master curriculum table */}
        {showOverview ? (
          <div className="page-width roadmap-overview-drawer">
            <div className="roadmap-overview-card">
              <h2 className="roadmap-overview-card__title">{DATASET.title}</h2>
              {DATASET.introBlocks.map((block, idx) => renderRichBlock(block, `intro-${idx}`))}
              {DATASET.curriculumTable ? (
                <div className="roadmap-overview-card__table">
                  {renderRichBlock({ type: "table", ...DATASET.curriculumTable }, "master-curriculum")}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>

      {/* B. Overall Progress Dashboard & Live Sync Bar */}
      <section className="roadmap-dashboard-band" aria-labelledby="roadmap-stats-title">
        <div className="page-width">
          <div className="roadmap-status-bar">
            <div className="roadmap-status-bar__info">
              <span className={`roadmap-sync-dot roadmap-sync-dot--${syncStatus}`} aria-hidden="true" />
              <div className="roadmap-status-bar__text">
                <strong>
                  {syncStatus === "loading" && "Connecting to live Firestore progress…"}
                  {syncStatus === "live" && (
                    hasRemoteDoc
                      ? "Live public progress · Firestore synced"
                      : "Live Firestore connected · 0 items recorded yet"
                  )}
                  {syncStatus === "error" && "Firestore connection error"}
                  {syncStatus === "unconfigured" && "Public snapshot · Live Firestore setup pending"}
                </strong>
                <span>
                  {syncStatus === "live" && `Last updated: ${formatUpdatedAt(lastUpdated)}${lastUpdatedBy ? ` by ${lastUpdatedBy}` : ""}`}
                  {syncStatus === "unconfigured" && "Add NEXT_PUBLIC_FIREBASE_* variables (see FIREBASE_SETUP.md) to enable real-time cross-device sync."}
                  {syncStatus === "loading" && "Subscribing to real-time updates from roadmapProgress/public."}
                  {syncStatus === "error" && syncError}
                </span>
              </div>
            </div>

            <div className="roadmap-status-bar__mode">
              {canEdit ? (
                <span className="roadmap-mode-pill roadmap-mode-pill--admin">
                  Admin mode · {user?.email}
                </span>
              ) : user ? (
                <span className="roadmap-mode-pill">Read-only account ({user.email})</span>
              ) : (
                <span className="roadmap-mode-pill">Public read-only view</span>
              )}

              {syncStatus === "error" ? (
                <button
                  type="button"
                  className="roadmap-btn"
                  onClick={() => setRetryCounter((n) => n + 1)}
                >
                  Retry
                </button>
              ) : null}

              {firebaseReady ? (
                user ? (
                  <button type="button" className="roadmap-btn" onClick={handleSignOut}>
                    Sign out
                  </button>
                ) : (
                  <button
                    type="button"
                    className="roadmap-btn roadmap-btn--accent"
                    onClick={() => {
                      setAuthError("");
                      setAuthDialogOpen(true);
                    }}
                  >
                    Admin sign in
                  </button>
                )
              ) : null}
            </div>
          </div>

          {saveStatus !== "idle" ? (
            <p className={`roadmap-save-note roadmap-save-note--${saveStatus}`} role="status">
              {saveMessage}
            </p>
          ) : null}

          <div className="roadmap-stats-grid">
            <div className="roadmap-stat-card roadmap-stat-card--primary">
              <span className="mono-label">Overall completion</span>
              <strong id="roadmap-stats-title" className="roadmap-stat-card__value">{totalPercent}%</strong>
              <span className="roadmap-stat-card__sub">Calculated live from {DATASET.totalTasks.toLocaleString()} items</span>
            </div>

            <div className="roadmap-stat-card">
              <span className="mono-label">Completed topics</span>
              <strong className="roadmap-stat-card__value">
                {totalDone.toLocaleString()} <span>/ {DATASET.totalTasks.toLocaleString()}</span>
              </strong>
              <span className="roadmap-stat-card__sub">
                {(DATASET.totalTasks - totalDone).toLocaleString()} remaining across 17 sections
              </span>
            </div>

            <div className="roadmap-stat-card">
              <span className="mono-label">Completed phases</span>
              <strong className="roadmap-stat-card__value">
                {completedCorePhases} <span>/ {CORE_PHASES.length}</span>
              </strong>
              <span className="roadmap-stat-card__sub">Core Master Curriculum phases</span>
            </div>

            <div className="roadmap-stat-card">
              <span className="mono-label">Current learning phase</span>
              <strong className="roadmap-stat-card__value roadmap-stat-card__value--phase">
                {currentPhase ? `Phase ${currentPhase.number}` : "—"}
              </strong>
              <span className="roadmap-stat-card__sub">
                {currentPhase ? currentPhase.shortTitle : "All phases complete"}
              </span>
            </div>
          </div>

          <div className="roadmap-overall-bar-wrap">
            <div className="roadmap-overall-bar__labels">
              <span>Overall Roadmap Progress</span>
              <span>{totalDone.toLocaleString()} / {DATASET.totalTasks.toLocaleString()} complete ({totalPercent}%)</span>
            </div>
            <div
              className="roadmap-progress-track"
              role="progressbar"
              aria-label="Overall AI Engineering Roadmap completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={totalPercent}
            >
              <div className="roadmap-progress-fill" style={{ width: `${totalPercent}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* C. Phase Overview (all 12 core phases + additional curriculum sections) */}
      <section className="roadmap-phases-section section-space" id="phase-overview" aria-labelledby="phases-heading">
        <div className="page-width">
          <div className="section-marker">
            <span>01</span>
            <span className="section-marker__line" aria-hidden="true" />
            <span>Master Curriculum</span>
          </div>
          <div className="roadmap-section-head">
            <h2 id="phases-heading">
              12 Core <em>Phases</em>
            </h2>
            <p>
              Select any phase below to explore its complete categories, subtopics, definitions, practical exercises, and projects in the original curriculum order.
            </p>
          </div>

          <div className="roadmap-phase-grid">
            {corePhaseStats.map(({ phase, total, done, remaining, percent, complete }) => {
              const isSelected = phase.id === activeSectionId;
              return (
                <article
                  key={phase.id}
                  className={`roadmap-phase-card${isSelected ? " is-selected" : ""}${complete ? " is-complete" : ""}`}
                >
                  <div className="roadmap-phase-card__top">
                    <span className="mono-label roadmap-phase-card__num">
                      PHASE {String(phase.number).padStart(2, "0")}
                    </span>
                    <span className="roadmap-phase-card__pct">{percent}%</span>
                  </div>
                  <h3 className="roadmap-phase-card__title">{phase.shortTitle}</h3>
                  <p className="roadmap-phase-card__duration">
                    {phase.duration || "Self-paced"}
                  </p>
                  <div className="roadmap-progress-track roadmap-progress-track--sm" aria-hidden="true">
                    <div className="roadmap-progress-fill" style={{ width: `${percent}%` }} />
                  </div>
                  <div className="roadmap-phase-card__footer">
                    <span>
                      {done} done · {remaining} remaining
                    </span>
                    <button
                      type="button"
                      className="roadmap-phase-card__btn"
                      onClick={() => openPhase(phase.id, true)}
                    >
                      Explore phase <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Additional preserved curriculum sections (13..16 + Final Career Target) */}
          <div className="roadmap-extra-strip" aria-label="Additional curriculum sections">
            <span className="mono-label">Additional curriculum sections (preserved in full)</span>
            <div className="roadmap-extra-grid">
              {EXTRA_SECTIONS.map((section) => {
                const total = section.taskIds.length;
                const done = countDone(section.taskIds, completedIds);
                const pct = formatPercent(done, total);
                const isSelected = section.id === activeSectionId;
                return (
                  <button
                    key={section.id}
                    type="button"
                    className={`roadmap-extra-card${isSelected ? " is-selected" : ""}`}
                    onClick={() => openPhase(section.id, true)}
                  >
                    <span className="mono-label">{sectionBadge(section)}</span>
                    <strong>{section.shortTitle}</strong>
                    <span className="roadmap-extra-card__meta">
                      {done} / {total} complete ({pct}%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* D. Detailed Interactive Roadmap */}
      <section
        ref={detailRef}
        className="roadmap-detail-section section-space"
        id="detailed-roadmap"
        aria-labelledby="detail-heading"
      >
        <div className="page-width">
          <div className="section-marker">
            <span>02</span>
            <span className="section-marker__line" aria-hidden="true" />
            <span>Interactive Curriculum</span>
          </div>

          <div className="roadmap-toolbar">
            <div className="roadmap-search-wrap">
              <input
                id="roadmap-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search topics, projects or resources…"
                aria-label="Search roadmap topics, projects, or resources"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="roadmap-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              ) : null}
            </div>

            <div className="roadmap-toolbar__actions">
              <select
                aria-label="Search scope"
                value={searchScope}
                onChange={(event) => setSearchScope(event.target.value as "active" | "all")}
              >
                <option value="all">Search: All 17 sections</option>
                <option value="active">Search: Current section</option>
              </select>
              <button type="button" className="roadmap-btn" onClick={expandAllActive}>
                Expand all
              </button>
              <button type="button" className="roadmap-btn" onClick={collapseAllActive}>
                Collapse all
              </button>
              <button type="button" className="roadmap-btn" onClick={handleExport}>
                Export JSON
              </button>
              <button
                type="button"
                className="roadmap-btn"
                onClick={handleImportTrigger}
                title={canEdit ? "Import progress JSON into Firestore" : "Admin sign-in required to modify official progress"}
              >
                Import JSON
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(event) => void handleImportFile(event.target.files?.[0])}
              />
              <button
                type="button"
                className="roadmap-btn roadmap-btn--danger"
                onClick={handleReset}
                title={canEdit ? "Reset all official checks" : "Admin sign-in required"}
              >
                Reset
              </button>
            </div>
          </div>

          {normalizedQuery ? (
            <p className="roadmap-search-summary" role="status">
              Showing <strong>{searchStats.tasks.toLocaleString()}</strong> matching checklist{" "}
              {searchStats.tasks === 1 ? "item" : "items"} across{" "}
              <strong>{searchStats.sections}</strong>{" "}
              {searchStats.sections === 1 ? "section" : "sections"} for “{searchQuery.trim()}”.
            </p>
          ) : (
            <div className="roadmap-phase-switcher" aria-label="Navigate between roadmap sections">
              <button
                type="button"
                className="roadmap-btn"
                disabled={activeSectionIndex <= 0}
                onClick={() => openPhase(DATASET.sections[activeSectionIndex - 1].id, false)}
              >
                ← Previous
              </button>
              <select
                aria-label="Jump to roadmap section"
                value={activeSectionId}
                onChange={(event) => openPhase(event.target.value, false)}
              >
                {DATASET.sections.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sectionNavLabel(sec)} — {sec.shortTitle}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="roadmap-btn"
                disabled={activeSectionIndex >= DATASET.sections.length - 1}
                onClick={() => openPhase(DATASET.sections[activeSectionIndex + 1].id, false)}
              >
                Next →
              </button>
            </div>
          )}

          <div className="roadmap-sections-list">
            {visibleSections.map((section) => {
              const secTotal = section.taskIds.length;
              const secDone = countDone(section.taskIds, completedIds);
              const secPct = formatPercent(secDone, secTotal);

              const hasSectionMatch =
                !normalizedQuery ||
                section.title.toLowerCase().includes(normalizedQuery) ||
                section.introBlocks.some((b) => blockMatchesQuery(b, normalizedQuery)) ||
                section.categories.some(
                  (c) =>
                    c.title.toLowerCase().includes(normalizedQuery) ||
                    c.blocks.some((b) => blockMatchesQuery(b, normalizedQuery)) ||
                    c.subtopics.some(
                      (s) =>
                        s.title.toLowerCase().includes(normalizedQuery) ||
                        s.blocks.some((b) => blockMatchesQuery(b, normalizedQuery)),
                    ),
                );

              if (!hasSectionMatch) return null;

              return (
                <article key={section.id} className="roadmap-detail-card">
                  <header className="roadmap-detail-card__head">
                    <div>
                      <div className="roadmap-detail-card__badges">
                        <span className="mono-label roadmap-detail-card__badge">
                          {sectionBadge(section)}
                        </span>
                        {section.level ? (
                          <span className="roadmap-chip">{section.level}</span>
                        ) : null}
                        {section.duration ? (
                          <span className="roadmap-chip">Duration: {section.duration}</span>
                        ) : null}
                      </div>
                      <h2 id={section.id === activeSection.id ? "detail-heading" : undefined} className="roadmap-detail-card__title">
                        {section.title}
                      </h2>
                    </div>

                    <div className="roadmap-detail-card__stats">
                      <span className="roadmap-detail-card__pct">{secPct}%</span>
                      <span className="mono-label">
                        {secDone} / {secTotal} complete
                      </span>
                      <div className="roadmap-progress-track roadmap-progress-track--sm" aria-hidden="true">
                        <div className="roadmap-progress-fill" style={{ width: `${secPct}%` }} />
                      </div>
                    </div>
                  </header>

                  {section.introBlocks.length > 0 ? (
                    <div className="roadmap-detail-card__intro">
                      {section.introBlocks.map((block, idx) =>
                        normalizedQuery && !blockMatchesQuery(block, normalizedQuery)
                          ? null
                          : renderRichBlock(block, `${section.id}-intro-${idx}`),
                      )}
                    </div>
                  ) : null}

                  <div className="roadmap-categories">
                    {section.categories.map(renderCategory)}
                  </div>
                </article>
              );
            })}

            {normalizedQuery && searchStats.tasks === 0 ? (
              <div className="roadmap-empty">
                <p>No checklist topics match “{searchQuery.trim()}”. Try another keyword or switch scope to all sections.</p>
                <button type="button" className="roadmap-btn" onClick={() => setSearchQuery("")}>
                  Reset search
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Admin authentication modal dialog */}
      <dialog
        ref={authDialogRef}
        className="roadmap-auth-dialog"
        aria-labelledby="roadmap-auth-title"
        onCancel={(event) => {
          event.preventDefault();
          setAuthDialogOpen(false);
        }}
      >
        <div className="roadmap-auth-dialog__head">
          <div>
            <span className="mono-label">Administrator access</span>
            <h2 id="roadmap-auth-title">Sign in to update progress</h2>
          </div>
          <button
            type="button"
            className="roadmap-auth-dialog__close"
            onClick={() => setAuthDialogOpen(false)}
            aria-label="Close sign-in dialog"
          >
            ×
          </button>
        </div>

        <p className="roadmap-auth-dialog__copy">
          Official progress writes are protected by Firebase Authentication and Firestore Security Rules. Visitors can read progress publicly without signing in.
        </p>

        <form className="roadmap-auth-form" onSubmit={handleEmailSignIn}>
          <label>
            <span>Admin email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={emailInput}
              onChange={(event) => setEmailInput(event.target.value)}
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={passwordInput}
              onChange={(event) => setPasswordInput(event.target.value)}
            />
          </label>
          {authError ? <p className="roadmap-auth-form__error" role="alert">{authError}</p> : null}
          <button type="submit" className="button button--primary" disabled={authBusy}>
            {authBusy ? "Signing in…" : "Sign in with email"}
          </button>
        </form>

        <div className="roadmap-auth-dialog__divider">
          <span>or</span>
        </div>

        <button
          type="button"
          className="button button--secondary roadmap-auth-dialog__google"
          disabled={authBusy}
          onClick={() => void handleGoogleSignIn()}
        >
          Continue with Google
        </button>
      </dialog>

      {/* Live toast notifications */}
      {toastMessage ? (
        <div className="roadmap-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
