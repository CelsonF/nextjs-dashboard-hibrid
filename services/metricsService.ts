import { Metric } from '../hooks/useMetrics';

const API_URL = '/api/metrics';

export const metricsService = {
  async fetchMetrics(): Promise<Metric[]> {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch metrics');
    }
    return response.json();
  },

  async updateMetric(metric: Metric): Promise<void> {
    const response = await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metric),
    });
    if (!response.ok) {
      throw new Error('Failed to update metric');
    }
  },
};