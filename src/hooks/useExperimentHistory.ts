import { useState, useEffect } from 'react';
import { ExperimentRecord } from '../types';

const STORAGE_KEY = 'chemlab_experiment_history_v1';

export function useExperimentHistory() {
  const [history, setHistory] = useState<ExperimentRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore write errors
    }
  }, [history]);

  const addRecord = (record: Omit<ExperimentRecord, 'id' | 'timestamp'>) => {
    const newRecord: ExperimentRecord = {
      ...record,
      id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setHistory((prev) => [newRecord, ...prev].slice(0, 30)); // Keep up to 30 history entries
  };

  const removeRecord = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return {
    history,
    addRecord,
    removeRecord,
    clearHistory,
  };
}
