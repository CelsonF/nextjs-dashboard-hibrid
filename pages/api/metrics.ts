import type { NextApiRequest, NextApiResponse } from 'next';

type Metric = {
  id: number;
  name: string;
  value: number;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<Metric[]>) {
  const metrics: Metric[] = [
    { id: 1, name: 'Usuários Ativos', value: Math.floor(Math.random() * 1000) },
    { id: 2, name: 'Vendas Hoje', value: Math.floor(Math.random() * 500) },
    { id: 3, name: 'Tickets Abertos', value: Math.floor(Math.random() * 50) },
  ];

  res.status(200).json(metrics);
}
