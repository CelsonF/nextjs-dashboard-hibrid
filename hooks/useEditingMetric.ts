import { useState } from 'react';

type Metric = {
  id: number;
  name: string;
  value: number;
};

export function useEditingMetric() {
  const [editingMetric, setEditingMetric] = useState<Metric | null>(null);

  const handleEdit = (metric: Metric) => {
    setEditingMetric(metric);
  };

  const handleChange = (field: keyof Metric, value: string | number) => {
    if (editingMetric) {
      setEditingMetric({ ...editingMetric, [field]: value });
    }
  };

  const resetEditing = () => {
    setEditingMetric(null);
  };

  return { editingMetric, handleEdit, handleChange, resetEditing };
}