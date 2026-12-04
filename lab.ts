export type Lang = 'en' | 'mn';

export type Discipline = 'chemistry' | 'biology' | 'physics';

export type ExperimentId =
  | 'titration'
  | 'ideal-gas'
  | 'enzyme-catalysis'
  | 'photosynthesis'
  | 'pendulum'
  | 'ohms-law';

export interface ColumnDef {
  key: string;
  label: string;
  unit?: string;
  decimals?: number;
  align?: 'left' | 'right';
}

export interface ChartConfig {
  xKey: string;
  yKey: string;
  xLabel: string;
  yLabel: string;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  fitMode?: 'linear' | 'connect';
}

export interface ExperimentMeta {
  id: ExperimentId;
  discipline: Discipline;
  disciplineLabel: string;
  title: string;
  shortTitle: string;
  gradeRange: string;
  duration: string;
  objective: string;
  equation: string;
  inquiryPrompt: string;
  procedureSteps: string[];
  columns: ColumnDef[];
  chart: ChartConfig;
}

export interface DataRow {
  id: string;
  trialNumber: number;
  timestamp: string;
  values: Record<string, number | string>;
  note: string;
}

export interface NotebookEntry {
  hypothesis: string;
  conclusion: string;
  completedSteps: number[];
  rows: DataRow[];
}

export type NotebookStore = Record<ExperimentId, NotebookEntry>;

export interface DisciplineBanner {
  discipline: Discipline;
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  accentHex: string;
}

export type EquipmentCategory = 'glassware' | 'measuring' | 'heating' | 'support';

export interface EquipmentLocalizedText {
  name: string;
  shortRole: string;
  description: string;
  typicalSizes: string;
  safetyTip: string;
}

export interface EquipmentItem {
  id: string;
  category: EquipmentCategory;
  imagePath: string;
  en: EquipmentLocalizedText;
  mn: EquipmentLocalizedText;
}

export type ExamTopic = 'equipment' | 'chemistry' | 'biology' | 'physics';

export interface ExamQuestionLocalized {
  prompt: string;
  options: string[];
  explanation: string;
}

export interface ExamQuestion {
  id: string;
  topic: ExamTopic;
  imagePath?: string;
  correctIndex: number;
  en: ExamQuestionLocalized;
  mn: ExamQuestionLocalized;
}

export interface ExamAttempt {
  id: string;
  dateIso: string;
  topic: 'all' | ExamTopic;
  score: number;
  total: number;
}
