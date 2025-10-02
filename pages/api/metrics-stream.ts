import type { NextApiRequest, NextApiResponse } from 'next';

let metrics = [
  { id: 1, name: 'Usuários Ativos', value: 100 },
  { id: 2, name: 'Vendas Hoje', value: 50 },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const sendMetrics = () => {
    res.write(`data: ${JSON.stringify(metrics)}\n\n`);
  };

  // Envia os dados iniciais
  sendMetrics();

  // Simula alterações no banco de dados
  const interval = setInterval(() => {
    metrics[0].value += 1; // Exemplo de alteração
    sendMetrics();
  }, 5000);

  // Limpa o intervalo quando a conexão é encerrada
  req.on('close', () => {
    clearInterval(interval);
    res.end();
  });
}