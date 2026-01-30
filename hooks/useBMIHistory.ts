import { useState, useEffect } from 'react';
import { HistoryEntry } from '../types';

const STORAGE_KEY = 'bmi_calculator_history';

export const useBMIHistory = () => {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntries(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveHistory = (newEntries: HistoryEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
  };

  const addEntry = (entry: Omit<HistoryEntry, 'id'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: crypto.randomUUID(),
    };
    const updated = [newEntry, ...entries];
    saveHistory(updated);
  };

  const removeEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    saveHistory(updated);
  };

  const clearHistory = () => {
    saveHistory([]);
  };

  return { entries, addEntry, removeEntry, clearHistory };
};
