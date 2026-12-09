export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center',
        color: '#5A6B8A',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 38,
            height: 38,
            margin: '0 auto 12px',
            borderRadius: '50%',
            border: '3px solid #DBE4F3',
            borderTopColor: '#2563EB',
            animation: 'page-loader-spin 0.8s linear infinite',
          }}
        />
        <span>Loading…</span>
      </div>
      <style>{`@keyframes page-loader-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
