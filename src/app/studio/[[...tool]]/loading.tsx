export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#eff2f5',
      color: '#49a760',
      fontFamily: 'var(--font-manrope), sans-serif'
    }}>
      <div style={{
        width: '50px',
        height: '50px',
        border: '5px solid #e7e7e7',
        borderTop: '5px solid #49a760',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <h2 style={{ marginTop: '20px' }}>Initializing Studio...</h2>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
