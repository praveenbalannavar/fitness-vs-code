import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

import API from '../api/api';

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await API.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] overflow-hidden px-4 py-10">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-8 bottom-12 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr,1.05fr]">
        <section className="glass-strong rounded-[32px] border border-white/10 p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-300 to-cyan-400 text-slate-950">
              <UserPlus className="h-8 w-8" />
            </div>
            <h2 className="font-poppins text-3xl font-bold text-white">Join as a gym member</h2>
            <p className="mt-2 text-sm text-slate-400">Member signup creates a user account only. Admin accounts stay reserved for gym owners.</p>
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
                <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="input-shell pl-12"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="pick your member name"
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
                  placeholder="name@example.com"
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
                  placeholder="create a secure password"
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full gap-2 py-3.5 disabled:opacity-70">
              {loading ? 'Creating account...' : 'Create member account'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already training with us?
            {' '}
            <Link to="/login" className="font-semibold text-cyan-300 hover:text-white">
              Sign in
            </Link>
          </p>

          <p className="mt-3 text-center text-sm text-slate-400">
            Gym owner?
            {' '}
            <Link to="/admin/register" className="font-semibold text-cyan-300 hover:text-white">
              Register as admin
            </Link>
          </p>
        </section>

        <section className="section-shell flex min-h-[620px] flex-col justify-between">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Personalized AI guidance from day one
            </div>
            <h1 className="font-poppins text-4xl font-bold text-white sm:text-5xl">
              Build a body plan that feels
              {' '}
              <span className="text-gradient">tailored, not generic</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Enter your data once and the platform turns it into calorie targets, diet guidance, training suggestions, progress charts, and coach-style insights.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Smart metrics', 'BMI, BMR, daily calories, and trend views'],
              ['Meal intelligence', 'Upload meal context and get instant analysis'],
              ['AI reports', 'Readable summaries you can actually act on'],
              ['Owner monitored', 'Your gym admin can support you with real data'],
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

export default Register;
