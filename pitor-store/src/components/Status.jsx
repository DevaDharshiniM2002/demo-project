export default function Status({ loading, error }) {
  if (loading)
    return (
      <div className="status-loading" role="status">
        <div style={{ fontSize: "2rem", marginBottom: 8 }}>⏳</div>
        <p>Loading…</p>
      </div>
    );
  if (error)
    return (
      <div className="status-error" role="alert">
        <div style={{ fontSize: "2rem", marginBottom: 8 }}>⚠️</div>
        <p>{error}</p>
      </div>
    );
  return null;
}
