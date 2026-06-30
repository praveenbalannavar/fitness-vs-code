import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  Flame,
  LayoutDashboard,
  Scale,
  Search,
  Shield,
  Users,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import API from '../../api/api';

const formatShortDate = (value) => {
  const parsed = new Date(value);
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [dashboardRes, usersRes] = await Promise.all([
          API.get('/admin/dashboard'),
          API.get('/admin/users'),
        ]);
        setDashboard(dashboardRes.data);
        setUsers(usersRes.data);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const chartData = useMemo(
    () => (dashboard?.aggregates || []).map((item) => ({ ...item, shortDate: formatShortDate(item.date) })),
    [dashboard]
  );

  const goalChart = useMemo(() => {
    const breakdown = dashboard?.goal_breakdown || {};
    return [
      { name: 'Lose weight', value: breakdown.lose_weight || 0, color: '#22d3ee' },
      { name: 'Maintain', value: breakdown.maintain || 0, color: '#60a5fa' },
      { name: 'Gain muscle', value: breakdown.gain_muscle || 0, color: '#34d399' },
    ];
  }, [dashboard]);

  const highlightedUsers = useMemo(() => users.slice(0, 5), [users]);

  if (loading) {
    return <div className="py-24 text-center text-slate-300">Loading owner analytics...</div>;
  }

  const stats = dashboard?.stats || {};

  return (
    <div className="grid gap-6 xl:grid-cols-[280px,1fr]">
      <aside className="section-shell h-fit">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <p className="metric-label">Owner console</p>
            <h2 className="font-poppins text-xl font-semibold text-white">FitAI Gym Ops</h2>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {[
            ['Overview', '/admin/dashboard', LayoutDashboard],
            ['Members', '/admin/users', Users],
            ['Meal logs', '/admin/meals', ClipboardList],
            ['Exercises', '/admin/exercises', Activity],
            ['Plans', '/admin/plans', Flame],
          ].map(([label, href, Icon]) => (
            <Link key={label} to={href} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10">
              <Icon className="h-4 w-4 text-cyan-300" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-[28px] border border-cyan-400/15 bg-cyan-400/10 p-5">
          <div className="metric-label">Membership completion</div>
          <div className="mt-3 text-4xl font-bold text-white">{stats.completion_rate || 0}%</div>
          <p className="mt-2 text-sm text-cyan-100/80">Members with a completed fitness profile and live AI guidance.</p>
        </div>
      </aside>

      <main className="space-y-6">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(3,7,18,0.94),rgba(8,47,73,0.94)_45%,rgba(6,78,59,0.94))] p-8"
        >
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                <BarChart3 className="h-4 w-4" />
                Gym-wide performance intelligence
              </div>
              <h1 className="mt-5 font-poppins text-4xl font-bold text-white sm:text-5xl">
                Monitor members like a
                {' '}
                <span className="text-gradient">real SaaS operator</span>
              </h1>
              <p className="mt-4 max-w-3xl text-slate-300">
                This workspace is built for the gym owner: who signed up, who is active, what goals dominate the floor, and where coaching attention should go next.
              </p>
            </div>

            <Link to="/admin/users" className="btn-primary gap-2 self-start lg:self-auto">
              Open member command center
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Total members', stats.total_users || 0, Users, 'non-admin accounts'],
            ['Average BMI', stats.average_bmi || 0, Scale, 'across profiled members'],
            ['Active today', stats.active_today || 0, Activity, 'members with workouts'],
            ['Reports stored', stats.reports_count || 0, ClipboardList, 'AI summaries generated'],
          ].map(([label, value, Icon, note]) => (
            <div key={label} className="metric-card">
              <div className="flex items-start justify-between">
                <div className="metric-label">{label}</div>
                <Icon className="h-5 w-5 text-cyan-300" />
              </div>
              <div className="mt-4 text-3xl font-bold text-white">{value}</div>
              <div className="mt-2 text-sm text-slate-400">{note}</div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="panel">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="metric-label">Platform trend</div>
                <h2 className="panel-title mt-2">Calories and movement</h2>
              </div>
              <Flame className="h-6 w-6 text-cyan-300" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="mb-3 text-sm text-slate-300">Calories in vs out</div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="adminIn" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.04} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                      <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                      <Area type="monotone" dataKey="calories_in" stroke="#22d3ee" fill="url(#adminIn)" />
                      <Area type="monotone" dataKey="calories_out" stroke="#34d399" fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="mb-3 text-sm text-slate-300">Steps and workout minutes</div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                      <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                      <Legend />
                      <Bar dataKey="steps" fill="#60a5fa" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="workout_minutes" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="metric-label">Goal mix</div>
                <h2 className="panel-title mt-2">What members are chasing</h2>
              </div>
              <TargetIcon />
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={goalChart} dataKey="value" nameKey="name" innerRadius={68} outerRadius={104} paddingAngle={3}>
                    {goalChart.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid gap-3">
              {goalChart.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="status-dot" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-slate-300">{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
          <div className="panel">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="metric-label">Today</div>
                <h2 className="panel-title mt-2">Operations snapshot</h2>
              </div>
              <Search className="h-6 w-6 text-cyan-300" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Calories in', Math.round(stats.today_calories_in || 0)],
                ['Calories out', Math.round(stats.today_calories_out || 0)],
                ['Steps logged', stats.today_steps || 0],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="metric-label">{label}</div>
                  <div className="mt-2 text-2xl font-bold text-white">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[28px] border border-white/10 bg-slate-950/50 p-5 text-sm text-slate-300">
              The platform currently tracks
              {' '}
              <span className="font-semibold text-white">{stats.total_meals || 0}</span>
              {' '}
              meal logs and
              {' '}
              <span className="font-semibold text-white">{stats.total_exercises || 0}</span>
              {' '}
              exercise entries, with
              {' '}
              <span className="font-semibold text-white">{stats.active_plans || 0}</span>
              {' '}
              active AI diet plans across the gym.
            </div>
          </div>

          <div className="panel">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="metric-label">Priority members</div>
                <h2 className="panel-title mt-2">Recent members to review</h2>
              </div>
              <Link to="/admin/users" className="text-sm font-medium text-cyan-300 hover:text-white">
                View all
              </Link>
            </div>

            <div className="space-y-3">
              {highlightedUsers.map((member) => (
                <div key={member.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <div className="font-semibold text-white">{member.username}</div>
                    <div className="text-sm text-slate-400">{member.email}</div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="capitalize text-white">{member.status}</div>
                    <div className="text-slate-500">
                      {member.profile?.fitness_goal ? member.profile.fitness_goal.replace('_', ' ') : 'profile pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const TargetIcon = () => (
  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
    <BarChart3 className="h-5 w-5" />
  </div>
);

export default AdminDashboard;
