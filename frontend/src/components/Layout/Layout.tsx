import { Link, Outlet } from 'react-router-dom';

/**
 * Root layout — provides navigation and renders child routes via <Outlet>.
 */
export function Layout() {
  return (
    <div
      style={{
        fontFamily: 'system-ui, sans-serif',
        maxWidth: 960,
        margin: '0 auto',
        padding: '0 1rem',
      }}
    >
      <header
        style={{ borderBottom: '1px solid #e5e7eb', padding: '1rem 0', marginBottom: '2rem' }}
      >
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <strong style={{ fontSize: '1.2rem' }}>ATS LTI</strong>
          <Link to="/" style={{ textDecoration: 'none', color: '#374151' }}>
            Home
          </Link>
          <Link to="/users" style={{ textDecoration: 'none', color: '#374151' }}>
            Users
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer
        style={{
          borderTop: '1px solid #e5e7eb',
          padding: '1rem 0',
          marginTop: '3rem',
          color: '#9ca3af',
          fontSize: '0.875rem',
        }}
      >
        ATS LTI © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
