export type RoadmapTask = {
  id: number;
  text: string;
  html: string;
};

export type RoadmapBlock =
  | { type: "paragraph"; html: string; text: string }
  | { type: "blockquote"; html: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "tasks"; items: RoadmapTask[] }
  | { type: "list"; ordered: boolean; items: string[] };

export type RoadmapSubtopic = {
  id: string;
  title: string;
  blocks: RoadmapBlock[];
  taskIds: number[];
};

export type RoadmapCategory = {
  id: string;
  title: string;
  blocks: RoadmapBlock[];
  subtopics: RoadmapSubtopic[];
  taskIds: number[];
};

export type RoadmapSectionKind =
  | "core-phase"
  | "interview-phase"
  | "resources"
  | "strategy"
  | "tracker"
  | "career-target";

export type RoadmapSection = {
  id: string;
  kind: RoadmapSectionKind;
  number: number | null;
  shortTitle: string;
  title: string;
  level: string;
  duration: string;
  introBlocks: RoadmapBlock[];
  categories: RoadmapCategory[];
  taskIds: number[];
};

export type RoadmapDataset = {
  title: string;
  introBlocks: RoadmapBlock[];
  studyMetrics: { value: string; label: string }[];
  curriculumTable: { headers: string[]; rows: string[][] } | null;
  sections: RoadmapSection[];
  totalTasks: number;
};

export type RoadmapProgressPayload = {
  format: "ai-engineering-roadmap-progress-v1";
  exportedAt: string;
  totalTasks: number;
  completedTaskIds: number[];
};
