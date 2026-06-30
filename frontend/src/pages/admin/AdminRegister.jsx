import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, KeyRound, Lock, Mail, ShieldPlus, UserRound } from 'lucide-react';

import API from '../../api/api';

const AdminRegister = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    admin_code: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await API.post('/auth/register', {
        ...form,
        role: 'admin',
      });
      navigate('/admin/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] overflow-hidden px-4 py-10">
      <div className="absolute inset-0">
        <div className="absolute left-10 top-14 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-10 bottom-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr,1.05fr]">
        <section className="glass-strong rounded-[32px] border border-white/10 p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-300 text-slate-950">
              <ShieldPlus className="h-8 w-8" />
            </div>
            <h2 className="font-poppins text-3xl font-bold text-white">Create admin account</h2>
            <p className="mt-2 text-sm text-slate-400">Use the owner access code to register an admin or gym-owner account.</p>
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
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  className="input-shell pl-12"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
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

            <div>
              <label className="label">Admin access code</label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="input-shell pl-12"
                  value={form.admin_code}
                  onChange={(e) => setForm({ ...form, admin_code: e.target.value })}
                  placeholder="enter owner setup code"
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full gap-2 py-3.5 disabled:opacity-70">
              {loading ? 'Creating admin...' : 'Create admin account'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already registered?
            {' '}
            <Link to="/admin/login" className="font-semibold text-cyan-300 hover:text-white">
              Sign in as admin
            </Link>
          </p>
        </section>

        <section className="section-shell flex min-h-[620px] flex-col justify-between">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              <ShieldPlus className="h-4 w-4" />
              Separate admin and member onboarding
            </div>
            <h1 className="font-poppins text-4xl font-bold text-white sm:text-5xl">
              Give owners their own
              {' '}
              <span className="text-gradient">secure entry point</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Admin accounts can now register too, but only with the configured access code, so the platform stays role-based instead of turning public signup into full control access.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Role-safe signup', 'Admin registration requires a code before the account is created.'],
              ['Separate login', 'Admins continue to use the dedicated owner login route.'],
              ['Gym operations', 'Admin users land in the owner analytics workspace after login.'],
              ['Member isolation', 'Regular member signup stays available on the standard registration page.'],
            ].map(([title, body]) => (
              <div key={title} className="glass-card p-5">
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminRegister;
