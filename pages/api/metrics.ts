import type { NextApiRequest, NextApiResponse } from 'next';

type Metric = {
  id: number;
  name: string;
  value: number;
};

let metrics: Metric[] = [
  { id: 1, name: 'Usuários Ativos', value: Math.floor(Math.random() * 1000) },
  { id: 2, name: 'Vendas Hoje', value: Math.floor(Math.random() * 500) },
  { id: 3, name: 'Tickets Abertos', value: Math.floor(Math.random() * 50) },
];

export default function handler(req: NextApiRequest, res: NextApiResponse<Metric[] | string>) {
  if (req.method === 'GET') {
    res.status(200).json(metrics);
  } else if (req.method === 'POST') {
    const { id, name, value } = req.body;
    metrics.push({ id, name, value });
    res.status(201).json(metrics);
  } else if (req.method === 'PUT') {
    const { id, value } = req.body;
    metrics = metrics.map((metric) =>
      metric.id === id ? { ...metric, value } : metric
    );
    res.status(200).json(metrics);
  } else {
    res.status(405).send('Method Not Allowed');
  }
}
