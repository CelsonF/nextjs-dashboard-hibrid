import { useEffect, useState } from 'react';

export type Metric = {
  id: number;
  name: string;
  value: number;
};

export function useMetrics(initialMetrics: Metric[]) {
  const [metrics, setMetrics] = useState<Metric[]>(initialMetrics);

  useEffect(() => {
    const eventSource = new EventSource('/api/metrics-stream');

    eventSource.onmessage = (event) => {
      const updatedMetrics: Metric[] = JSON.parse(event.data);
      setMetrics(updatedMetrics);
    };

    return () => eventSource.close();
  }, []);

  return { metrics, setMetrics };
}