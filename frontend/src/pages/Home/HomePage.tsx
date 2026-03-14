import { useHealth } from '../../hooks/useUsers';

/**
 * Home page — displays API health status fetched from the backend.
 */
export function HomePage() {
  const { data: health, isLoading, isError, error } = useHealth();

  return (
    <section>
      <h1>Welcome to ATS LTI</h1>
      <p>Applicant Tracking System — Full-stack monorepo demo.</p>

      <div
        style={{
          marginTop: '2rem',
          padding: '1.5rem',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          maxWidth: 400,
        }}
      >
        <h2 style={{ marginTop: 0 }}>API Health</h2>

        {isLoading && <p>Checking API status…</p>}

        {isError && (
          <p style={{ color: '#dc2626' }}>
            ❌ API unavailable — {error instanceof Error ? error.message : 'Unknown error'}
          </p>
        )}

        {health && (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              Status: <span style={{ color: '#16a34a', fontWeight: 600 }}>✅ {health.status}</span>
            </li>
            <li>Uptime: {health.uptime.toFixed(2)} s</li>
            <li>Timestamp: {new Date(health.timestamp).toLocaleString()}</li>
          </ul>
        )}
      </div>
    </section>
  );
}
