import { Component } from 'react';

/**
 * Catches render errors anywhere below it and shows a recovery screen
 * instead of a blank page.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info?.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleHome = () => {
    window.location.assign('/');
  };

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div
        role="alert"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px',
          background: '#F4F7FC',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: 480,
            textAlign: 'center',
            background: '#fff',
            borderRadius: 20,
            padding: '40px 28px',
            boxShadow: '0 4px 24px rgba(11,26,51,0.07)',
          }}
        >
          <div style={{ fontSize: 44 }}>⚠️</div>
          <h1 style={{ marginTop: 8, fontSize: 24, color: '#0B1A33' }}>Something went wrong</h1>
          <p style={{ marginTop: 10, color: '#5A6B8A', lineHeight: 1.6 }}>
            An unexpected error occurred while displaying this page. Reloading usually fixes it.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                border: 'none',
                background: '#2563EB',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reload page
            </button>
            <button
              type="button"
              onClick={this.handleHome}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                border: '1.5px solid #DBE4F3',
                background: '#fff',
                color: '#2563EB',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Go to home
            </button>
          </div>
        </div>
      </div>
    );
  }
}
