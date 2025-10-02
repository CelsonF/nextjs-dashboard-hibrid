import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>🚀 Next.js Dashboard Híbrido (TypeScript)</h1>
      <p>Exemplo de SSR + CSR em Next.js com TypeScript.</p>
      <Link href="/dashboard">Ir para o Dashboard</Link>
    </div>
  );
}
