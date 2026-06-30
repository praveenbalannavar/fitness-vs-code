import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, Dumbbell } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const Login = () => {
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
      login(res.data.access_token, res.data.user);
      navigate(res.data.user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] overflow-hidden px-4 py-10">
      <div className="absolute inset-0">
        <div className="absolute left-[8%] top-20 h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl" />
        <div className="absolute right-[8%] top-10 h-72 w-72 rounded-full bg-emerald-500/12 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <section className="section-shell flex min-h-[620px] flex-col justify-between">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
              <ShieldCheck className="h-4 w-4" />
              Gym-grade AI coaching and owner oversight
            </div>
            <h1 className="font-poppins text-4xl font-bold text-white sm:text-5xl">
              Sign in to your
              {' '}
              <span className="text-gradient">performance cockpit</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Members get personalized fitness intelligence. Owners get a real-time operating view of every member in the gym.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Adaptive plans', 'AI diet, training, and progress insights'],
              ['Daily tracking', 'Meals, workouts, steps, and recovery'],
              ['Owner control', 'Search, monitor, and manage members'],
            ].map(([title, body]) => (
              <div key={title} className="glass-card p-5">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/12 text-cyan-300">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-strong rounded-[32px] border border-white/10 p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h2 className="font-poppins text-3xl font-bold text-white">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-400">Use the same sign-in for member or owner access. Role routing happens automatically.</p>
          </div>

          {error ? (
            <div className="mb-6 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Username</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="input-shell pl-12"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="member or admin username"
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
                  placeholder="enter your password"
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full gap-2 py-3.5 disabled:opacity-70">
              {loading ? 'Signing in...' : 'Enter platform'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
            Admin demo account:
            {' '}
            <span className="font-semibold text-white">admin / admin123</span>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            New member?
            {' '}
            <Link to="/register" className="font-semibold text-cyan-300 hover:text-white">
              Create your account
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default Login;
