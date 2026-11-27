import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

type ErrorBoundaryState = { hasError: boolean; errorMessage: string };

class AppErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('OFLAG app render failed:', error, info.componentStack);
    this.setState({ errorMessage: error.message || 'Unknown runtime error' });
  }

  render() {
    if (this.state.hasError) {
      return (
        <main dir="rtl" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#060606', color: '#fff', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
          <section>
            <h1 style={{ color: '#ff8a8a', fontSize: 24, marginBottom: 12 }}>تعذّر تحميل الموقع</h1>
            <p style={{ color: 'rgba(255,255,255,.7)', marginBottom: 20 }}>حدث خطأ أثناء تشغيل الصفحة. أعد تحميل الموقع للمحاولة مرة أخرى.</p>
            {this.state.errorMessage && <pre dir="ltr" style={{ maxWidth: 'min(680px, 90vw)', overflowWrap: 'anywhere', whiteSpace: 'pre-wrap', textAlign: 'left', color: '#ffb4b4', fontSize: 12, margin: '0 auto 20px' }}>{this.state.errorMessage}</pre>}
            <button onClick={() => window.location.reload()} style={{ border: '1px solid #e10600', borderRadius: 12, padding: '12px 20px', background: '#1a0808', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              إعادة تحميل الصفحة
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
