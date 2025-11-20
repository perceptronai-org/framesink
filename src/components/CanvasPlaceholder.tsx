const CanvasPlaceholder = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.grid}></div>
      <div style={styles.label}>Canvas coming soon</div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    height: '100%',
    minHeight: '380px',
    border: '1px dashed rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  grid: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
    backgroundSize: '40px 40px'
  },
  label: {
    position: 'relative',
    padding: '12px 16px',
    background: 'rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    color: '#e2e8f0',
    letterSpacing: '0.03em',
    textTransform: 'uppercase',
    fontSize: '0.85rem'
  }
};

export default CanvasPlaceholder;
