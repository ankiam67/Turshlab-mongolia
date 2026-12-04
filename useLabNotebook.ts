import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXPERIMENTS, getLocalizedExperiment } from '../data/experiments';
import { DataRow, ExperimentId, Lang, NotebookEntry, NotebookStore } from '../types/lab';

const STORAGE_KEY = 'benchwork_lab_notebook_v1';

function createEmptyStore(): NotebookStore {
  return EXPERIMENTS.reduce((acc, exp) => {
    acc[exp.id] = {
      hypothesis: '',
      conclusion: '',
      completedSteps: [],
      rows: [],
    };
    return acc;
  }, {} as NotebookStore);
}

function loadInitialStore(): NotebookStore {
  const empty = createEmptyStore();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<NotebookStore>;
    const merged = { ...empty };
    for (const exp of EXPERIMENTS) {
      const saved = parsed[exp.id];
      if (saved) {
        merged[exp.id] = {
          hypothesis: typeof saved.hypothesis === 'string' ? saved.hypothesis : '',
          conclusion: typeof saved.conclusion === 'string' ? saved.conclusion : '',
          completedSteps: Array.isArray(saved.completedSteps) ? saved.completedSteps : [],
          rows: Array.isArray(saved.rows) ? saved.rows : [],
        };
      }
    }
    return merged;
  } catch {
    return empty;
  }
}

export function useLabNotebook() {
  const [store, setStore] = useState<NotebookStore>(() => loadInitialStore());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [store]);

  const addTrial = useCallback(
    (expId: ExperimentId, values: Record<string, number | string>, note = '') => {
      setStore((prev) => {
        const entry = prev[expId];
        const nextTrial =
          entry.rows.length > 0
            ? Math.max(...entry.rows.map((r) => r.trialNumber)) + 1
            : 1;
        const now = new Date();
        const timestamp = now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        const newRow: DataRow = {
          id: `${expId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          trialNumber: nextTrial,
          timestamp,
          values,
          note,
        };
        return {
          ...prev,
          [expId]: {
            ...entry,
            rows: [...entry.rows, newRow],
          },
        };
      });
    },
    []
  );

  const updateTrialNote = useCallback(
    (expId: ExperimentId, rowId: string, note: string) => {
      setStore((prev) => {
        const entry = prev[expId];
        return {
          ...prev,
          [expId]: {
            ...entry,
            rows: entry.rows.map((r) => (r.id === rowId ? { ...r, note } : r)),
          },
        };
      });
    },
    []
  );

  const deleteTrial = useCallback((expId: ExperimentId, rowId: string) => {
    setStore((prev) => {
      const entry = prev[expId];
      return {
        ...prev,
        [expId]: {
          ...entry,
          rows: entry.rows.filter((r) => r.id !== rowId),
        },
      };
    });
  }, []);

  const clearTrials = useCallback((expId: ExperimentId) => {
    setStore((prev) => ({
      ...prev,
      [expId]: {
        ...prev[expId],
        rows: [],
      },
    }));
  }, []);

  const updateReflection = useCallback(
    (expId: ExperimentId, field: 'hypothesis' | 'conclusion', text: string) => {
      setStore((prev) => ({
        ...prev,
        [expId]: {
          ...prev[expId],
          [field]: text,
        },
      }));
    },
    []
  );

  const toggleStep = useCallback((expId: ExperimentId, stepIndex: number) => {
    setStore((prev) => {
      const entry = prev[expId];
      const exists = entry.completedSteps.includes(stepIndex);
      const completedSteps = exists
        ? entry.completedSteps.filter((i) => i !== stepIndex)
        : [...entry.completedSteps, stepIndex].sort((a, b) => a - b);
      return {
        ...prev,
        [expId]: {
          ...entry,
          completedSteps,
        },
      };
    });
  }, []);

  const exportExperimentCSV = useCallback(
    (expId: ExperimentId, lang: Lang = 'en') => {
      const meta = getLocalizedExperiment(expId, lang);
      const entry: NotebookEntry = store[expId];
      const headers = [
        lang === 'mn' ? 'Туршилт' : 'Trial',
        lang === 'mn' ? 'Цаг' : 'Time',
        ...meta.columns.map((c) => (c.unit ? `${c.label} (${c.unit})` : c.label)),
        lang === 'mn' ? 'Ажиглалтын тэмдэглэл' : 'Observation Note',
      ];
      const escapeCsv = (val: string | number) => {
        const str = String(val ?? '');
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };
      const lines = [
        headers.map(escapeCsv).join(','),
        ...entry.rows.map((row) =>
          [
            row.trialNumber,
            row.timestamp,
            ...meta.columns.map((c) => {
              const raw = row.values[c.key];
              if (typeof raw === 'number' && c.decimals !== undefined) {
                return raw.toFixed(c.decimals);
              }
              return raw ?? '';
            }),
            row.note,
          ]
            .map(escapeCsv)
            .join(',')
        ),
      ];
      const bom = '\uFEFF';
      const blob = new Blob([bom + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `benchwork-${expId}-data.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    [store]
  );

  const exportAllJSON = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      application: 'Benchwork Virtual Science Lab',
      notebook: store,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `benchwork-lab-notebook-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [store]);

  const totalTrials = useMemo(
    () => Object.values(store).reduce((sum, entry) => sum + entry.rows.length, 0),
    [store]
  );

  return {
    store,
    totalTrials,
    addTrial,
    updateTrialNote,
    deleteTrial,
    clearTrials,
    updateReflection,
    toggleStep,
    exportExperimentCSV,
    exportAllJSON,
  };
}
