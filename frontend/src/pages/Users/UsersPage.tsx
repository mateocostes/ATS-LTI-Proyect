import { useState } from 'react';
import { useUsers, useCreateUser } from '../../hooks/useUsers';
import type { CreateUserPayload } from '../../types';

/**
 * Users page — lists all users and provides a simple creation form.
 */
export function UsersPage() {
  const { data: users = [], isLoading, isError, error } = useUsers();
  const createUser = useCreateUser();

  const [form, setForm] = useState<CreateUserPayload>({ name: '', email: '' });
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      await createUser.mutateAsync(form);
      setForm({ name: '', email: '' });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to create user');
    }
  };

  return (
    <section>
      <h1>Users</h1>

      {/* ── Create user form ─────────────────────────────────────────────── */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '2rem' }}
      >
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          required
          style={{ padding: '0.5rem', borderRadius: 4, border: '1px solid #d1d5db', flex: 1 }}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          required
          style={{ padding: '0.5rem', borderRadius: 4, border: '1px solid #d1d5db', flex: 1 }}
        />
        <button
          type="submit"
          disabled={createUser.isPending}
          style={{
            padding: '0.5rem 1.25rem',
            background: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          {createUser.isPending ? 'Saving…' : 'Add User'}
        </button>
      </form>

      {formError && <p style={{ color: '#dc2626' }}>{formError}</p>}

      {/* ── User list ────────────────────────────────────────────────────── */}
      {isLoading && <p>Loading users…</p>}

      {isError && (
        <p style={{ color: '#dc2626' }}>
          Failed to load users — {error instanceof Error ? error.message : 'Unknown error'}
        </p>
      )}

      {!isLoading && !isError && users.length === 0 && (
        <p style={{ color: '#6b7280' }}>No users yet. Add one above!</p>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['Name', 'Email', 'Created'].map((h) => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  borderBottom: '2px solid #e5e7eb',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <td style={{ padding: '0.5rem 0.75rem' }}>{user.name}</td>
              <td style={{ padding: '0.5rem 0.75rem' }}>{user.email}</td>
              <td style={{ padding: '0.5rem 0.75rem', color: '#6b7280' }}>
                {new Date(user.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
