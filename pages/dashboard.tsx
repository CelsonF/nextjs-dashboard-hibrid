import { GetServerSideProps } from 'next';
import { useEffect, useState } from 'react';
import styles from '../components/Dashboard.module.css';
import Button from '../components/Button';
import Input from '../components/Input';
import { useMetrics } from '../hooks/useMetrics';
import { useEditingMetric } from '../hooks/useEditingMetric';

type Metric = {
  id: number;
  name: string;
  value: number;
};

type Props = {
  initialMetrics: Metric[];
};

export default function Dashboard({ initialMetrics }: Props) {
  const { metrics, setMetrics } = useMetrics(initialMetrics);
  const { editingMetric, handleEdit, handleChange, resetEditing } = useEditingMetric();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource('/api/metrics-stream');

    eventSource.onmessage = (event) => {
      const updatedMetrics: Metric[] = JSON.parse(event.data);
      setMetrics(updatedMetrics);
    };

    return () => eventSource.close();
  }, [setMetrics]);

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
    resetEditing();
    setLoading(false);
  };

  return (
    <div className={styles.dashboardContainer}>
      <h1 className={styles.title}>📊 Dashboard Híbrido</h1>
      {loading && <p className={styles.loading}>Atualizando dados...</p>}

      <div className={styles.dashboardTableWrapper}>
        <table className={styles.dashboardTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Valor</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric) => (
              <tr key={metric.id}>
                <td>{metric.id}</td>
                <td>
                  {editingMetric?.id === metric.id ? (
                    <Input
                      type="text"
                      value={editingMetric.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Digite o nome"
                      variant="outlined"
                    />
                  ) : (
                    metric.name
                  )}
                </td>
                <td>
                  {editingMetric?.id === metric.id ? (
                    <Input
                      type="number"
                      value={editingMetric.value}
                      onChange={(e) => handleChange('value', Number(e.target.value))}
                      placeholder="Digite o valor"
                      variant="outlined"
                    />
                  ) : (
                    metric.value
                  )}
                </td>
                <td>
                  {editingMetric?.id === metric.id ? (
                    <Button onClick={handleSave} disabled={loading} variant="primary">
                      Salvar
                    </Button>
                  ) : (
                    <Button onClick={() => handleEdit(metric)} variant="secondary">
                      Editar
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
