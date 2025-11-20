import { FormEvent, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import CanvasPlaceholder from './components/CanvasPlaceholder';

export type PipelineGraph = {
  nodes: Array<{
    id: string;
    element: string;
    params: Record<string, string>;
  }>;
  edges: Array<{
    from: string;
    to: string;
  }>;
};

function App() {
  const [pipeline, setPipeline] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const generate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    const sampleGraph: PipelineGraph = {
      nodes: [
        { id: 'source', element: 'filesrc', params: { location: 'video.mp4' } },
        { id: 'decoder', element: 'decodebin', params: {} },
        { id: 'sink', element: 'autovideosink', params: {} }
      ],
      edges: [
        { from: 'source', to: 'decoder' },
        { from: 'decoder', to: 'sink' }
      ]
    };

    try {
      const result = await invoke<string>('generate_gst_launch', { graph: sampleGraph });
      setPipeline(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate pipeline');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>GStreamer Pipeline Designer</h1>
        <p style={styles.subtitle}>
          v0.0.1 — A tiny starting point for a visual pipeline builder. The canvas below will evolve into a
          drag-and-drop editor.
        </p>
      </header>

      <main style={styles.layout}>
        <section style={styles.canvasSection}>
          <CanvasPlaceholder />
        </section>

        <section style={styles.panel}>
          <form onSubmit={generate}>
            <h2 style={styles.panelTitle}>Generate Sample Pipeline</h2>
            <p style={styles.panelCopy}>
              This sends a predefined graph to the Rust backend and returns a <code>gst-launch-1.0</code> command.
            </p>
            <button style={styles.button} type="submit" disabled={isLoading}>
              {isLoading ? 'Generating...' : 'Generate Sample Pipeline'}
            </button>
          </form>

          {error && <p style={styles.error}>{error}</p>}
          {pipeline && (
            <div style={styles.resultBox}>
              <p style={styles.resultLabel}>Result</p>
              <code style={styles.resultText}>{pipeline}</code>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    padding: '32px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  title: {
    margin: 0,
    fontSize: '2.6rem'
  },
  subtitle: {
    margin: 0,
    color: '#475569',
    maxWidth: '840px',
    lineHeight: 1.6
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '18px'
  },
  canvasSection: {
    background: '#0f172a',
    borderRadius: '18px',
    padding: '18px',
    boxShadow: '0 30px 60px rgba(15, 23, 42, 0.15)',
    minHeight: '420px'
  },
  panel: {
    background: '#ffffff',
    borderRadius: '18px',
    padding: '20px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 14px 35px rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  panelTitle: {
    margin: '0 0 8px 0'
  },
  panelCopy: {
    margin: 0,
    color: '#475569'
  },
  button: {
    marginTop: '16px',
    padding: '12px 16px',
    borderRadius: '12px',
    border: 'none',
    background: '#0ea5e9',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 12px 24px rgba(14, 165, 233, 0.3)',
    transition: 'transform 160ms ease, box-shadow 160ms ease'
  },
  error: {
    color: '#dc2626',
    margin: 0
  },
  resultBox: {
    background: '#f8fafc',
    padding: '14px',
    borderRadius: '12px',
    border: '1px dashed #cbd5e1'
  },
  resultLabel: {
    margin: '0 0 4px 0',
    color: '#475569',
    fontWeight: 600
  },
  resultText: {
    wordBreak: 'break-all',
    display: 'block'
  }
};

export default App;
