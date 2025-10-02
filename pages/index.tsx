const Home: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Arial, sans-serif',
    }}>
      <h1 style={{ fontSize: '2.5rem', color: '#333' }}>Bem-vindo ao Next.js Dashboard</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', margin: '1rem 0' }}>
        Gerencie seus dados de forma eficiente e em tempo real.
      </p>
      <a
        href="/dashboard"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          color: '#fff',
          backgroundColor: '#0070f3',
          borderRadius: '5px',
          textDecoration: 'none',
          transition: 'background-color 0.3s ease',
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#005bb5')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#0070f3')}
      >
        Acessar Dashboard
      </a>
    </div>
  );
};

export default Home;
