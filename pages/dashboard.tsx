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

  useEffect(() => {
    let mounted = true;
    const fetchAndSet = async () => {
      setLoading(true);
      const res = await fetch('/api/metrics');
      const data: Metric[] = await res.json();
      if (mounted) setMetrics(data);
      setLoading(false);
    };

    // fetch immediately after mount to refresh stale data
    fetchAndSet();
    const interval = setInterval(fetchAndSet, 10000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📊 Dashboard Híbrido</h1>
      {loading && <p>Atualizando dados...</p>}
      <ul>
        {metrics.map((m) => (
          <li key={m.id}>
            {m.name}: <strong>{m.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Use absolute URL when fetching from server during SSR (protocol + host)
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
