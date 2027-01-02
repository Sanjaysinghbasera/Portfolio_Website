"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  isFirebaseConfigured,
  subscribeToPublicRoadmap,
} from "./lib/firebase-roadmap";
import rawData from "./ai-engineering-journey/roadmap-data.json";
import type { RoadmapDataset } from "./ai-engineering-journey/roadmap-types";
import "./roadmap-display.scss";

const DATASET = rawData as RoadmapDataset;
const CORE_PHASES = DATASET.sections.filter((section) => section.kind === "core-phase");
const ALL_TASK_IDS = Array.from(new Set(DATASET.sections.flatMap((section) => section.taskIds)));

type SyncStatus = "unconfigured" | "loading" | "live" | "error";

function countDone(taskIds: number[], completedIds: Set<number>): number {
  return taskIds.reduce((count, id) => count + Number(completedIds.has(id)), 0);
}

function toPercent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

const profileAreas = [
  { icon: "◇", title: "AI / ML Engineering", summary: "Machine learning, deep learning, LLMs" },
  { icon: "⌘", title: "Technical Foundations", summary: "Python, computer science, data structures" },
  { icon: "▱", title: "Project Portfolio", summary: "11+ major projects across the curriculum" },
  { icon: "⌁", title: "Deployment & MLOps", summary: "Model serving, cloud, production systems" },
];

export function RoadmapDisplay() {
  const firebaseReady = isFirebaseConfigured();
  const [completedIds, setCompletedIds] = useState<Set<number>>(() => new Set());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(firebaseReady ? "loading" : "unconfigured");

  useEffect(() => {
    if (!firebaseReady) {
      setSyncStatus("unconfigured");
      return undefined;
    }

    setSyncStatus("loading");
    const unsubscribe = subscribeToPublicRoadmap(
      (snapshot) => {
        setCompletedIds(new Set(snapshot.completedTaskIds));
        setSyncStatus("live");
      },
      () => setSyncStatus("error"),
    );

    return () => unsubscribe?.();
  }, [firebaseReady]);

  const phaseStats = useMemo(
    () => CORE_PHASES.map((phase) => {
      const done = countDone(phase.taskIds, completedIds);
      return { phase, done, total: phase.taskIds.length, percent: toPercent(done, phase.taskIds.length) };
    }),
    [completedIds],
  );

  const totalDone = countDone(ALL_TASK_IDS, completedIds);
  const totalPercent = toPercent(totalDone, ALL_TASK_IDS.length);
  const completedPhases = phaseStats.filter(({ done, total }) => total > 0 && done === total).length;
  const currentPhase = phaseStats.find(({ done, total }) => done < total)?.phase;

  const syncLabel = {
    unconfigured: "Public roadmap snapshot",
    loading: "Connecting to live progress",
    live: "Live public progress",
    error: "Progress sync unavailable",
  }[syncStatus];

  return (
    <div className="roadmap-display">
      <div className="roadmap-display__dashboard">
        <section className="roadmap-display-card roadmap-display-card--progress" aria-labelledby="roadmap-progress-title" data-reveal>
          <div className="roadmap-display-card__heading">
            <span className="roadmap-display-card__icon" aria-hidden="true">◎</span>
            <div>
              <h3 id="roadmap-progress-title">Roadmap Progress</h3>
              <p>My structured learning and project journey</p>
            </div>
          </div>

          <div className="roadmap-display-progress__summary">
            <strong><span>{totalPercent}%</span> Complete</strong>
            <span>{completedPhases} / {CORE_PHASES.length} phases</span>
          </div>
          <div
            className="roadmap-display-progress__track"
            role="progressbar"
            aria-label="Overall roadmap progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={totalPercent}
          >
            <span style={{ width: `${totalPercent}%` }} />
          </div>

          <div className="roadmap-display-progress__details">
            <div>
              <span className="roadmap-display-card__detail-icon" aria-hidden="true">✓</span>
              <strong>{totalDone} / {ALL_TASK_IDS.length}</strong>
              <span>Topics completed</span>
            </div>
            <div>
              <span className="roadmap-display-card__detail-icon" aria-hidden="true">◇</span>
              <strong>{completedPhases}</strong>
              <span>Phases completed</span>
            </div>
            <div>
              <span className="roadmap-display-card__detail-icon" aria-hidden="true">⚑</span>
              <strong>{currentPhase ? `Phase ${currentPhase.number}` : "—"}</strong>
              <span>{currentPhase?.shortTitle ?? "All phases complete"}</span>
            </div>
          </div>
          <p className="roadmap-display-card__sync" role="status">{syncLabel}</p>
        </section>

        <section className="roadmap-display-card roadmap-display-card--profile" aria-labelledby="roadmap-profile-title" data-reveal>
          <div className="roadmap-display-card__heading">
            <span className="roadmap-display-card__icon" aria-hidden="true">♙</span>
            <div>
              <h3 id="roadmap-profile-title">AI Engineering Profile</h3>
              <p>A quick view of what this roadmap covers</p>
            </div>
          </div>
          <div className="roadmap-display-profile-grid">
            {profileAreas.map((area) => (
              <article className="roadmap-display-profile-item" key={area.title}>
                <span className="roadmap-display-profile-item__icon" aria-hidden="true">{area.icon}</span>
                <div>
                  <h4>{area.title}</h4>
                  <p>{area.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="roadmap-display__phase-heading">
        <div>
          <span className="roadmap-display-card__icon roadmap-display-card__icon--heading" aria-hidden="true">◇</span>
          <h3>Technical Expertise &amp; Project Portfolio</h3>
        </div>
        <Link className="roadmap-display__full-link" href="/ai-engineering-journey/">
          View Full Roadmap <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="roadmap-display-phase-grid">
        {phaseStats.slice(0, 3).map(({ phase, done, total, percent }) => {
          const complete = total > 0 && done === total;
          const status = complete ? "Completed" : done > 0 ? "In progress" : "Not started";
          return (
            <article className="roadmap-display-phase" key={phase.id} data-reveal>
              <div className="roadmap-display-phase__top">
                <span className="roadmap-display-phase__number">{String(phase.number).padStart(2, "0")}</span>
                <span className={`roadmap-display-phase__status${complete ? " is-complete" : done > 0 ? " is-active" : ""}`}>
                  {status}
                </span>
              </div>
              <h4>{phase.shortTitle}</h4>
              <p className="roadmap-display-phase__topics">
                {phase.categories.slice(0, 3).map((category) => category.title.replace(/^\d+(\.\d+)?\s*/, "")).join(" · ")}
              </p>
              <div className="roadmap-display-phase__meta">
                <span>{done} / {total} topics</span>
                <span>{phase.duration || "Self-paced"}</span>
              </div>
              <div className="roadmap-display-phase__track" aria-hidden="true">
                <span style={{ width: `${percent}%` }} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
