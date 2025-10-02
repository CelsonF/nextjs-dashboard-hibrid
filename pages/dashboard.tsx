import { GetServerSideProps } from 'next';
import { useEffect, useState } from 'react';

type Metric = {
  id: number;
  name: string;
  value: number;
};

type Props = {
  initialMetrics: Metric[];
};

export default function Dashboard({ initialMetrics }: Props) {
  const [metrics, setMetrics] = useState<Metric[]>(initialMetrics);
  const [loading, setLoading] = useState(false);
  const [editingMetric, setEditingMetric] = useState<Metric | null>(null);

  useEffect(() => {
    const eventSource = new EventSource('/api/metrics-stream');

    eventSource.onmessage = (event) => {
      const updatedMetrics: Metric[] = JSON.parse(event.data);
      setMetrics(updatedMetrics);
    };

    return () => eventSource.close();
  }, []);

  const handleEdit = (metric: Metric) => {
    setEditingMetric(metric);
  };

  const handleSave = async () => {
    if (!editingMetric) return;

    setLoading(true);
    await fetch('/api/metrics', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingMetric),
    });
    const res = await fetch('/api/metrics');
    const updatedMetrics: Metric[] = await res.json();
    setMetrics(updatedMetrics);
    setEditingMetric(null);
    setLoading(false);
  };

  const handleChange = (field: keyof Metric, value: string | number) => {
    if (editingMetric) {
      setEditingMetric({ ...editingMetric, [field]: value });
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📊 Dashboard Híbrido</h1>
      {loading && <p>Atualizando dados...</p>}

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Nome</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Valor</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr key={metric.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{metric.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {editingMetric?.id === metric.id ? (
                  <input
                    type="text"
                    value={editingMetric.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                ) : (
                  metric.name
                )}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {editingMetric?.id === metric.id ? (
                  <input
                    type="number"
                    value={editingMetric.value}
                    onChange={(e) => handleChange('value', Number(e.target.value))}
                  />
                ) : (
                  metric.value
                )}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {editingMetric?.id === metric.id ? (
                  <button onClick={handleSave}>Salvar</button>
                ) : (
                  <button onClick={() => handleEdit(metric)}>Editar</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const host = context.req.headers.host || 'localhost:3000';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  const res = await fetch(`${protocol}://${host}/api/metrics`);
  const initialMetrics: Metric[] = await res.json();

  return {
    props: {
      initialMetrics,
    },
  };
};
