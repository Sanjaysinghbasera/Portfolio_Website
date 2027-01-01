"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  isFirebaseConfigured,
  subscribeToPublicRoadmap,
} from "../lib/firebase-roadmap";
import rawData from "../ai-engineering-journey/roadmap-data.json";
import type { RoadmapDataset } from "../ai-engineering-journey/roadmap-types";
import "./roadmap-overview.scss";

const DATASET = rawData as RoadmapDataset;
const CORE_PHASES = DATASET.sections.filter((section) => section.kind === "core-phase");
const ALL_TASK_IDS = Array.from(new Set(DATASET.sections.flatMap((section) => section.taskIds)));

type SyncStatus = "unconfigured" | "loading" | "live" | "error";

function countDone(taskIds: number[], completedIds: Set<number>): number {
  return taskIds.reduce((count, id) => count + Number(completedIds.has(id)), 0);
}

function percent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export function RoadmapOverview() {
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
      return {
        phase,
        done,
        total: phase.taskIds.length,
        percent: percent(done, phase.taskIds.length),
      };
    }),
    [completedIds],
  );

  const totalDone = countDone(ALL_TASK_IDS, completedIds);
  const totalPercent = percent(totalDone, ALL_TASK_IDS.length);
  const completedPhases = phaseStats.filter(({ done, total }) => total > 0 && done === total).length;
  const currentPhase =
    phaseStats.find(({ done, total }) => done < total)?.phase ?? CORE_PHASES[CORE_PHASES.length - 1];

  const syncText = {
    unconfigured: "Public progress snapshot",
    loading: "Connecting to live roadmap progress…",
    live: "Live roadmap progress · synced with Firestore",
    error: "Live progress is unavailable right now",
  }[syncStatus];

  return (
    <div className="roadmap-display">
      <section className="roadmap-display__hero" aria-labelledby="roadmap-display-title">
        <div className="page-width">
          <p className="eyebrow">AI Engineer · Learning Tracker</p>
          <h1 id="roadmap-display-title">AI Engineering <em>Journey</em></h1>
          <p className="roadmap-display__intro">
            A practical, project-driven path through programming, computer science, data, machine learning, and AI systems.
          </p>
        </div>
      </section>

      <section className="roadmap-display__dashboard" aria-label="Roadmap dashboard">
        <div className="page-width">
          <div className="roadmap-display__cards">
            <section className="roadmap-display-card roadmap-display-card--progress" aria-labelledby="roadmap-progress-title">
              <div className="roadmap-display-card__heading">
                <div>
                  <span className="mono-label">{syncText}</span>
                  <h2 id="roadmap-progress-title">Roadmap Progress</h2>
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
                  <span className="roadmap-display__detail-icon" aria-hidden="true">✓</span>
                  <strong>{totalDone} / {ALL_TASK_IDS.length}</strong>
                  <span>Topics completed</span>
                </div>
                <div>
                  <span className="roadmap-display__detail-icon" aria-hidden="true">◇</span>
                  <strong>{completedPhases}</strong>
                  <span>Phases completed</span>
                </div>
                <div>
                  <span className="roadmap-display__detail-icon" aria-hidden="true">⚑</span>
                  <strong>{currentPhase ? `Phase ${currentPhase.number}` : "—"}</strong>
                  <span>{currentPhase?.shortTitle ?? "All phases complete"}</span>
                </div>
              </div>
            </section>

            <aside className="roadmap-display-card roadmap-display-card--snapshot" aria-labelledby="roadmap-snapshot-title">
              <div className="roadmap-display-card__heading">
                <div>
                  <span className="mono-label">THE CURRICULUM</span>
                  <h2 id="roadmap-snapshot-title">Roadmap Snapshot</h2>
                  <p>A quick view of the learning plan</p>
                </div>
              </div>
              <div className="roadmap-display-snapshot">
                {DATASET.studyMetrics.map((metric, index) => (
                  <div className="roadmap-display-snapshot__item" key={metric.label}>
                    <span className="roadmap-display-snapshot__icon" aria-hidden="true">
                      {index === 0 ? "◷" : index === 1 ? "▦" : index === 2 ? "⌘" : "◇"}
                    </span>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="roadmap-display__phases" aria-labelledby="roadmap-phases-title">
        <div className="page-width">
          <div className="roadmap-display__section-heading">
            <div>
              <span className="mono-label">THE LEARNING PATH</span>
              <h2 id="roadmap-phases-title">Core phases</h2>
            </div>
            <Link className="roadmap-display__full-link" href="/ai-engineering-journey/">
              View Full Roadmap <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="roadmap-display-phase-grid">
            {phaseStats.map(({ phase, done, total, percent: phasePercent }) => {
              const isComplete = total > 0 && done === total;
              const status = isComplete ? "Completed" : done > 0 ? "In progress" : "Not started";
              return (
                <article className="roadmap-display-phase" key={phase.id}>
                  <div className="roadmap-display-phase__top">
                    <span className="roadmap-display-phase__number">{String(phase.number).padStart(2, "0")}</span>
                    <span className={`roadmap-display-phase__status${isComplete ? " is-complete" : done > 0 ? " is-active" : ""}`}>
                      {status}
                    </span>
                  </div>
                  <h3>{phase.shortTitle}</h3>
                  <div className="roadmap-display-phase__topics">
                    {phase.categories.slice(0, 3).map((category) => (
                      <span key={category.id}>{category.title}</span>
                    ))}
                  </div>
                  <div className="roadmap-display-phase__meta">
                    <span>{total} topics</span>
                    <span>{phase.duration || "Self-paced"}</span>
                  </div>
                  <div className="roadmap-display-phase__track" aria-hidden="true">
                    <span style={{ width: `${phasePercent}%` }} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
