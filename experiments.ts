import { DisciplineBanner, ExperimentId, ExperimentMeta } from '../types/lab';

export const DISCIPLINE_BANNERS: DisciplineBanner[] = [
  {
    discipline: 'chemistry',
    title: 'Chemistry',
    subtitle: 'Acid-base titrations & gas kinetics',
    imagePath: '/src/assets/images/chemistry_lab_bench_1796192337437.jpg',
    imageAlt: 'Borosilicate glass burette clamped above a conical flask containing pale pink phenolphthalein solution',
    accentHex: '#0284C7',
  },
  {
    discipline: 'biology',
    title: 'Biology',
    subtitle: 'Enzyme rates & plant photosynthesis',
    imagePath: '/src/assets/images/biology_lab_bench_1796192336874.jpg',
    imageAlt: 'Optical microscope beside a glass beaker with aquatic Elodea pondweed releasing oxygen bubbles',
    accentHex: '#059669',
  },
  {
    discipline: 'physics',
    title: 'Physics',
    subtitle: 'Pendulum gravity & DC circuit laws',
    imagePath: '/src/assets/images/physics_lab_bench_1796192338418.jpg',
    imageAlt: 'Brass pendulum bob with protractor scale next to a DC power supply, analog voltmeter, and resistor board',
    accentHex: '#D97706',
  },
];

export const EXPERIMENTS: ExperimentMeta[] = [
  {
    id: 'titration',
    discipline: 'chemistry',
    disciplineLabel: 'Chemistry',
    title: 'Acid-Base Titration & Equivalence Point',
    shortTitle: 'Acid-Base Titration',
    gradeRange: 'Grade 10–12',
    duration: '15 min',
    objective:
      'Dispense standardized 0.10 M NaOH from a burette into 25.0 mL of unknown acid to map the pH curve and pinpoint the equivalence point.',
    equation: 'HA(aq) + OH⁻(aq) → A⁻(aq) + H₂O(l)',
    inquiryPrompt:
      'Compare the pH at the equivalence point for strong acid (HCl) versus weak acid (CH₃COOH). Why does a weak acid curve show a buffer region?',
    procedureSteps: [
      'Select analyte acid (0.10 M HCl or 0.10 M CH₃COOH) and phenolphthalein indicator.',
      'Record the initial pH reading at 0.0 mL NaOH added.',
      'Add NaOH in 2.0–5.0 mL increments up to 20.0 mL, logging pH after each addition.',
      'Switch to 0.1 mL dropwise additions near 24.0–26.0 mL to capture the steep equivalence jump.',
      'Continue to 35.0 mL to observe excess base plateau, then inspect your pH curve.',
    ],
    columns: [
      { key: 'volume', label: 'NaOH Added', unit: 'mL', decimals: 1, align: 'right' },
      { key: 'ph', label: 'pH', decimals: 2, align: 'right' },
      { key: 'analyte', label: 'Analyte', align: 'left' },
      { key: 'colorState', label: 'Flask State', align: 'left' },
    ],
    chart: {
      xKey: 'volume',
      yKey: 'ph',
      xLabel: 'Volume NaOH Added (mL)',
      yLabel: 'Solution pH',
      xMin: 0,
      xMax: 40,
      yMin: 0,
      yMax: 14,
      fitMode: 'connect',
    },
  },
  {
    id: 'ideal-gas',
    discipline: 'chemistry',
    disciplineLabel: 'Chemistry',
    title: 'Ideal Gas Law & Piston Kinetics',
    shortTitle: 'Ideal Gas Law',
    gradeRange: 'Grade 9–12',
    duration: '12 min',
    objective:
      'Manipulate chamber volume, Kelvin temperature, and gas moles to test Boyle’s inverse pressure law and Charles’s thermal expansion.',
    equation: 'P · V = n · R · T   (R = 0.08206 L·atm/mol·K)',
    inquiryPrompt:
      'Hold temperature and moles constant while halving the volume from 8.0 L to 4.0 L. How do molecular wall collisions and pressure respond?',
    procedureSteps: [
      'Lock temperature at 300 K and moles at 1.00 mol (Isothermal mode).',
      'Adjust volume from 10.0 L down to 2.0 L in 2.0 L steps, recording pressure at each volume.',
      'Switch to Isochoric mode (constant volume 5.0 L) and sweep temperature from 200 K to 600 K.',
      'Inspect the P vs V graph and verify P × V remains constant during isothermal compression.',
    ],
    columns: [
      { key: 'volume', label: 'Volume', unit: 'L', decimals: 2, align: 'right' },
      { key: 'temp', label: 'Temp', unit: 'K', decimals: 0, align: 'right' },
      { key: 'moles', label: 'Moles', unit: 'mol', decimals: 2, align: 'right' },
      { key: 'pressure', label: 'Pressure', unit: 'atm', decimals: 2, align: 'right' },
      { key: 'pvProduct', label: 'P × V', unit: 'L·atm', decimals: 1, align: 'right' },
    ],
    chart: {
      xKey: 'volume',
      yKey: 'pressure',
      xLabel: 'Chamber Volume V (L)',
      yLabel: 'Gas Pressure P (atm)',
      xMin: 0,
      xMax: 11,
      yMin: 0,
      fitMode: 'connect',
    },
  },
  {
    id: 'enzyme-catalysis',
    discipline: 'biology',
    disciplineLabel: 'Biology',
    title: 'Catalase Enzyme Kinetics & Denaturation',
    shortTitle: 'Enzyme Catalysis',
    gradeRange: 'Grade 9–12',
    duration: '15 min',
    objective:
      'Measure oxygen gas evolved from hydrogen peroxide breakdown under varying temperature, pH, and substrate concentration.',
    equation: '2 H₂O₂(aq) —[Catalase]→ 2 H₂O(l) + O₂(g)',
    inquiryPrompt:
      'At what temperature does catalase reach peak oxygen production, and what structural change occurs once the flask exceeds 55 °C?',
    procedureSteps: [
      'Set pH to 7.0 and substrate H₂O₂ to 3.0%. Run a 30-second baseline trial at 20 °C.',
      'Log the total O₂ collected and initial reaction rate (mL/s).',
      'Repeat 30-second trials at 30 °C, 37 °C, 45 °C, 55 °C, and 65 °C without changing pH.',
      'Plot Reaction Rate vs Temperature to locate the thermal optimum and denaturation threshold.',
    ],
    columns: [
      { key: 'temp', label: 'Temp', unit: '°C', decimals: 0, align: 'right' },
      { key: 'ph', label: 'pH', decimals: 1, align: 'right' },
      { key: 'substrate', label: 'H₂O₂', unit: '%', decimals: 1, align: 'right' },
      { key: 'o2Volume', label: 'O₂ (30s)', unit: 'mL', decimals: 1, align: 'right' },
      { key: 'rate', label: 'Rate', unit: 'mL/s', decimals: 2, align: 'right' },
    ],
    chart: {
      xKey: 'temp',
      yKey: 'rate',
      xLabel: 'Temperature (°C)',
      yLabel: 'Reaction Rate (mL O₂/s)',
      xMin: 0,
      xMax: 80,
      yMin: 0,
      fitMode: 'connect',
    },
  },
  {
    id: 'photosynthesis',
    discipline: 'biology',
    disciplineLabel: 'Biology',
    title: 'Photosynthesis Rate in Elodea Pondweed',
    shortTitle: 'Elodea Photosynthesis',
    gradeRange: 'Grade 8–11',
    duration: '12 min',
    objective:
      'Count oxygen bubbles released by aquatic Elodea across lamp distances and light wavelengths to investigate limiting factors.',
    equation: '6 CO₂ + 6 H₂O —[Light]→ C₆H₁₂O₆ + 6 O₂',
    inquiryPrompt:
      'Why does Elodea produce dramatically fewer bubbles under green 530 nm light compared to red 660 nm or blue 450 nm light?',
    procedureSteps: [
      'Set light filter to White, NaHCO₃ to 1.0%, and water temperature to 25 °C.',
      'Place the lamp at 80 cm, count bubbles (manually or with the counter), and record bubbles/min.',
      'Move the lamp closer in steps (60 cm, 40 cm, 25 cm, 15 cm) and log each rate.',
      'Test Red, Blue, and Green filters at 20 cm to compare chlorophyll absorption efficiency.',
    ],
    columns: [
      { key: 'distance', label: 'Distance', unit: 'cm', decimals: 0, align: 'right' },
      { key: 'intensity', label: 'Rel. Light', decimals: 1, align: 'right' },
      { key: 'filter', label: 'Light Filter', align: 'left' },
      { key: 'bubblesPerMin', label: 'O₂ Rate', unit: 'bpm', decimals: 0, align: 'right' },
    ],
    chart: {
      xKey: 'intensity',
      yKey: 'bubblesPerMin',
      xLabel: 'Relative Light Intensity (10⁴ / d²)',
      yLabel: 'Oxygen Rate (bubbles/min)',
      xMin: 0,
      yMin: 0,
      fitMode: 'connect',
    },
  },
  {
    id: 'pendulum',
    discipline: 'physics',
    disciplineLabel: 'Physics',
    title: 'Simple Pendulum & Measuring Gravity (g)',
    shortTitle: 'Simple Pendulum',
    gradeRange: 'Grade 9–12',
    duration: '15 min',
    objective:
      'Time oscillation periods across string lengths, bob masses, and release angles to verify period laws and calculate local g.',
    equation: 'T = 2π √(L / g)   ⇒   T² = (4π² / g) · L',
    inquiryPrompt:
      'Plot T² against string length L. How can you determine gravitational acceleration g directly from the slope of your best-fit line?',
    procedureSteps: [
      'Set release angle to 10° (small-angle regime) and Earth gravity (9.81 m/s²).',
      'Measure the period T for lengths L = 0.40 m, 0.80 m, 1.20 m, 1.60 m, and 2.00 m using the stopwatch or photogate.',
      'Record each trial so T² and calculated g are logged automatically.',
      'Test a different bob mass (Wood 20g vs Steel 100g) at L = 1.00 m to test mass independence.',
    ],
    columns: [
      { key: 'length', label: 'Length L', unit: 'm', decimals: 2, align: 'right' },
      { key: 'mass', label: 'Bob Mass', unit: 'g', decimals: 0, align: 'right' },
      { key: 'period', label: 'Period T', unit: 's', decimals: 3, align: 'right' },
      { key: 'periodSq', label: 'T²', unit: 's²', decimals: 3, align: 'right' },
      { key: 'calcG', label: 'Calc. g', unit: 'm/s²', decimals: 2, align: 'right' },
    ],
    chart: {
      xKey: 'length',
      yKey: 'periodSq',
      xLabel: 'String Length L (m)',
      yLabel: 'Period Squared T² (s²)',
      xMin: 0,
      xMax: 2.2,
      yMin: 0,
      fitMode: 'linear',
    },
  },
  {
    id: 'ohms-law',
    discipline: 'physics',
    disciplineLabel: 'Physics',
    title: 'Ohm’s Law & Non-Ohmic Circuit Lab',
    shortTitle: 'Ohm’s Law Circuits',
    gradeRange: 'Grade 9–12',
    duration: '12 min',
    objective:
      'Sweep DC supply voltage across fixed resistors, series/parallel networks, and a filament bulb to analyze I–V curves.',
    equation: 'V = I · R   |   P = V · I',
    inquiryPrompt:
      'Why does a 47 Ω carbon resistor yield a straight I–V line through the origin while the tungsten filament lamp curves downward at high voltage?',
    procedureSteps: [
      'Select a 47 Ω resistor in Single Resistor mode and close the knife switch.',
      'Sweep supply voltage from 2.0 V to 12.0 V in 2.0 V increments, recording current I at each step.',
      'Observe the linear slope (1/R) on the I–V chart.',
      'Switch component to Tungsten Filament Lamp, clear or compare, and log readings to observe non-ohmic heating.',
    ],
    columns: [
      { key: 'voltage', label: 'Voltage V', unit: 'V', decimals: 1, align: 'right' },
      { key: 'current', label: 'Current I', unit: 'A', decimals: 3, align: 'right' },
      { key: 'resistance', label: 'V/I Ratio', unit: 'Ω', decimals: 1, align: 'right' },
      { key: 'power', label: 'Power', unit: 'W', decimals: 2, align: 'right' },
      { key: 'component', label: 'Load', align: 'left' },
    ],
    chart: {
      xKey: 'voltage',
      yKey: 'current',
      xLabel: 'Supply Voltage V (V)',
      yLabel: 'Circuit Current I (A)',
      xMin: 0,
      xMax: 12.5,
      yMin: 0,
      fitMode: 'linear',
    },
  },
];

import { EXPERIMENT_TRANSLATIONS } from '../i18n/translations';
import { Lang } from '../types/lab';

export const EXPERIMENT_MAP: Record<ExperimentId, ExperimentMeta> = EXPERIMENTS.reduce(
  (acc, exp) => {
    acc[exp.id] = exp;
    return acc;
  },
  {} as Record<ExperimentId, ExperimentMeta>
);

export function getLocalizedExperiment(id: ExperimentId, lang: Lang): ExperimentMeta {
  const base = EXPERIMENT_MAP[id];
  const tr = EXPERIMENT_TRANSLATIONS[lang][id];
  return {
    ...base,
    disciplineLabel: tr.disciplineLabel,
    title: tr.title,
    shortTitle: tr.shortTitle,
    gradeRange: tr.gradeRange,
    duration: tr.duration,
    objective: tr.objective,
    inquiryPrompt: tr.inquiryPrompt,
    procedureSteps: tr.procedureSteps,
    columns: base.columns.map((col) => {
      const colTr = tr.columnLabels[col.key];
      return colTr ? { ...col, label: colTr.label, unit: colTr.unit } : col;
    }),
    chart: {
      ...base.chart,
      xLabel: tr.chart.xLabel,
      yLabel: tr.chart.yLabel,
    },
  };
}
