export type SuiteCategory = "Cliffside" | "Courtyard" | "Residence";

export interface SanctuaryMoodScene {
  id: string;
  timeLabel: string;
  title: string;
  subtitle: string;
  solarPhase: number; // 0..1
  image: string;
}

export interface EstateLocationNode {
  id: string;
  code: string;
  name: string;
  elevation: string;
  walkTime: string;
  mapX: number; // SVG 0..700
  mapY: number; // SVG 0..380
  description: string;
  image: string;
}

export interface SanctuarySuite {
  id: string;
  code: string;
  name: string;
  category: SuiteCategory;
  areaSqm: number;
  nightlyUsd: number;
  orientation: string;
  poolSpec: string;
  narrative: string;
  image: string;
}

export interface SanctuaryRitual {
  id: string;
  code: string;
  title: string;
  duration: string;
  priceUsd: number;
  description: string;
  image: string;
}
