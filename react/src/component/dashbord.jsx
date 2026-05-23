import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await authApi.me();
        if (mounted) setUser(res.user);
      } catch {
        if (mounted) setUser(null);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  async function logout() {
    setBusy(true);
    try {
      await authApi.logout();
    } finally {
      navigate('/login', { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">HRMS Dashboard</h1>
            <p className="text-sm text-gray-600">
              {user ? `Welcome, ${user.name || user.email}` : 'Loading user...'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/employees');
              }}
              className="text-sm text-indigo-700 hover:text-indigo-900 font-medium"
            >
              Employees
            </a>
            <button
              onClick={logout}
              disabled={busy}
              className="px-3 py-2 rounded bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {busy ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-5">
            <div className="text-sm text-gray-600">Module</div>
            <div className="text-lg font-semibold mt-1">Authentication</div>
            <div className="text-sm text-gray-600 mt-2">
              JWT stored in httpOnly cookie with protected routes.
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-5">
            <div className="text-sm text-gray-600">Module</div>
            <div className="text-lg font-semibold mt-1">Employees</div>
            <div className="text-sm text-gray-600 mt-2">
              CRUD endpoints and UI (create, edit, delete).
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-5">
            <div className="text-sm text-gray-600">Getting started</div>
            <div className="text-lg font-semibold mt-1">Next</div>
            <div className="text-sm text-gray-600 mt-2">
              Go to Employees and add the first record.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
