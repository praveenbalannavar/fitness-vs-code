import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, UserRound, ArrowRight, LineChart } from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import API from '../../api/api';

const AdminLogin = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/login', form);
      if (res.data.user.role !== 'admin') {
        setError('This account is not authorized for the owner console.');
        return;
      }
      login(res.data.access_token, res.data.user);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] overflow-hidden px-4 py-10">
      <div className="absolute inset-0">
        <div className="absolute left-12 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr,0.95fr]">
        <section className="section-shell flex min-h-[620px] flex-col justify-between">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              <Shield className="h-4 w-4" />
              Owner console for gym operations
            </div>
            <h1 className="font-poppins text-4xl font-bold text-white sm:text-5xl">
              Run your gym like a
              {' '}
              <span className="text-gradient">premium AI SaaS</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Track member health data, identify who needs support, and manage performance trends from a single dashboard built for gym owners.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Live analytics', 'User counts, BMI trends, calories, and activity'],
              ['Member drilldown', 'See meals, workouts, reports, and plan status'],
              ['Operational clarity', 'Search, filter, and manage members quickly'],
            ].map(([title, body]) => (
              <div key={title} className="glass-card p-5">
                <LineChart className="mb-3 h-5 w-5 text-cyan-300" />
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-strong rounded-[32px] border border-white/10 p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-300 text-slate-950">
              <Shield className="h-8 w-8" />
            </div>
            <h2 className="font-poppins text-3xl font-bold text-white">Admin access</h2>
            <p className="mt-2 text-sm text-slate-400">Reserved for the gym owner and staff-level admins.</p>
          </div>

          {error ? (
            <div className="mb-6 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Admin username</label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="input-shell pl-12"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  className="input-shell pl-12"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full gap-2 py-3.5 disabled:opacity-70">
              {loading ? 'Authenticating...' : 'Open owner console'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
            Default admin:
            {' '}
            <span className="font-semibold text-white">admin / admin123</span>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Need an admin account?
            {' '}
            <Link to="/admin/register" className="font-semibold text-cyan-300 hover:text-white">
              Register as admin
            </Link>
          </p>

          <p className="mt-3 text-center text-sm text-slate-400">
            Member trying to sign in?
            {' '}
            <Link to="/login" className="font-semibold text-cyan-300 hover:text-white">
              Use member login
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default AdminLogin;
