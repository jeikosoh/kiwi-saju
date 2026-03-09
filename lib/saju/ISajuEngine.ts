export interface Pillar {
  heavenlyStem: string;
  earthlyBranch: string;
  combined: string;
  element: string;
  yinYang: string;
}

export interface SajuPillars {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}

export interface OhaengDistribution {
  목: number;
  화: number;
  토: number;
  금: number;
  수: number;
}

export interface SibsinItem {
  name: string;
  hanja: string;
  count: number;
  description: string;
}

export interface DaeunItem {
  startAge: number;
  endAge: number;
  heavenlyStem: string;
  earthlyBranch: string;
  combined: string;
  isCurrent: boolean;
  stemOhaeng?: string;
  branchOhaeng?: string;
  stemSibsin?: string;
  branchSibsin?: string;
}

export interface SeunItem {
  year: number;
  heavenlyStem: string;
  earthlyBranch: string;
  combined: string;
  stemOhaeng?: string;
  branchOhaeng?: string;
  stemSibsin?: string;
  branchSibsin?: string;
}

export interface SajuResult {
  pillars: SajuPillars;
  ohaeng: OhaengDistribution;
  sibsin: SibsinItem[];
  daeun: DaeunItem[];
  seun: SeunItem[];
  ilgan: string;
  strength: string;
  yongShen: string;
  solarDate?: { year: number; month: number; day: number }; // 음력 입력 시 변환된 양력 날짜
}

export interface BirthInput {
  name?: string;
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  gender: 'male' | 'female';
  isLunar?: boolean;
  longitudeDeg?: number;
  tzOffsetHours?: number;
}
