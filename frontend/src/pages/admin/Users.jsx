import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Filter,
  Flame,
  Search,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  Legend,
} from 'recharts';

import API from '../../api/api';

const formatShortDate = (value) => {
  const parsed = new Date(value);
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filters, setFilters] = useState({ search: '', goal: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = async (nextFilters = filters) => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(nextFilters).filter(([, value]) => value));
      const res = await API.get('/admin/users', { params });
      setUsers(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(filters);
  }, []);

  const openDetail = async (userId) => {
    const res = await API.get(`/admin/users/${userId}`);
    setSelectedUser(res.data);
  };

  const applyFilters = async (e) => {
    e.preventDefault();
    await fetchUsers(filters);
  };

  const removeUser = async (userId) => {
    setDeletingId(userId);
    try {
      await API.delete(`/admin/users/${userId}`);
      if (selectedUser?.user?.id === userId) {
        setSelectedUser(null);
      }
      await fetchUsers(filters);
    } finally {
      setDeletingId(null);
    }
  };

  const statusSummary = useMemo(() => {
    return users.reduce((acc, user) => {
      acc[user.status] = (acc[user.status] || 0) + 1;
      return acc;
    }, {});
  }, [users]);

  const detailProgress = useMemo(
    () => (selectedUser?.progress || []).map((item) => ({ ...item, shortDate: formatShortDate(item.date) })),
    [selectedUser]
  );

  return (
    <div className="space-y-6">
      <section className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="metric-label">Admin member directory</div>
            <h1 className="mt-2 font-poppins text-4xl font-bold text-white">Monitor every member</h1>
            <p className="mt-3 max-w-3xl text-slate-300">
              Search, filter, inspect, and manage gym members with a drilldown view that surfaces profile, progress, meal logs, workouts, and AI reports.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['Onboarding', statusSummary.onboarding || 0],
              ['Cutting', statusSummary.cutting || 0],
              ['Building', statusSummary.building || 0],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="metric-label">{label}</div>
                <div className="mt-2 text-2xl font-bold text-white">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <form onSubmit={applyFilters} className="grid gap-4 md:grid-cols-[1.2fr,0.9fr,0.9fr,auto]">
          <div>
            <label className="label">Search member</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input className="input-shell pl-12" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="username or email" />
            </div>
          </div>
          <div>
            <label className="label">Goal</label>
            <select className="input-shell" value={filters.goal} onChange={(e) => setFilters({ ...filters, goal: e.target.value })}>
              <option value="">All goals</option>
              <option value="lose_weight">Lose weight</option>
              <option value="maintain">Maintain</option>
              <option value="gain_muscle">Gain muscle</option>
            </select>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input-shell" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="">All statuses</option>
              <option value="onboarding">Onboarding</option>
              <option value="cutting">Cutting</option>
              <option value="maintaining">Maintaining</option>
              <option value="building">Building</option>
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" className="btn-primary w-full gap-2 md:w-auto">
              <Filter className="h-4 w-4" />
              Apply
            </button>
          </div>
        </form>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
        <div className="panel overflow-hidden">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="panel-title">Members</h2>
            <span className="text-sm text-slate-400">{users.length} results</span>
          </div>

          <div className="scrollbar-thin overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-white/10 text-slate-400">
                <tr>
                  <th className="pb-4 pr-4 font-medium">Member</th>
                  <th className="pb-4 pr-4 font-medium">Status</th>
                  <th className="pb-4 pr-4 font-medium">Goal</th>
                  <th className="pb-4 pr-4 font-medium">BMI</th>
                  <th className="pb-4 pr-4 font-medium">Meals</th>
                  <th className="pb-4 pr-4 font-medium">Exercises</th>
                  <th className="pb-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((member) => (
                  <tr key={member.id} className="border-b border-white/6 text-slate-200">
                    <td className="py-4 pr-4">
                      <div className="font-medium text-white">{member.username}</div>
                      <div className="text-xs text-slate-500">{member.email}</div>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">
                        {member.status}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-slate-300">
                      {member.profile?.fitness_goal ? member.profile.fitness_goal.replace('_', ' ') : 'pending'}
                    </td>
                    <td className="py-4 pr-4">{member.profile?.bmi || '--'}</td>
                    <td className="py-4 pr-4">{member.meals_count}</td>
                    <td className="py-4 pr-4">{member.exercises_count}</td>
                    <td className="py-4">
                      <div className="flex gap-2">
                        <button onClick={() => openDetail(member.id)} className="btn-secondary px-3 py-2 text-xs">
                          View
                        </button>
                        <button
                          onClick={() => removeUser(member.id)}
                          disabled={deletingId === member.id}
                          className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs text-rose-200"
                        >
                          {deletingId === member.id ? 'Removing...' : 'Remove'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!loading && users.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 px-4 py-10 text-center text-slate-500">
                No members matched the current filters.
              </div>
            ) : null}
          </div>
        </div>

        <div className="panel">
          {selectedUser ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="metric-label">Member drilldown</div>
                  <h2 className="mt-2 font-poppins text-3xl font-semibold text-white">{selectedUser.user.username}</h2>
                  <p className="mt-2 text-sm text-slate-400">{selectedUser.user.email}</p>
                </div>
                <button onClick={() => setSelectedUser(null)} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ['BMI', selectedUser.profile?.bmi || '--', UserRound],
                  ['Calories', selectedUser.profile?.recommended_calories || '--', Flame],
                  ['Steps trend', selectedUser.progress?.[selectedUser.progress.length - 1]?.steps || 0, Activity],
                ].map(([label, value, Icon]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between">
                      <span className="metric-label">{label}</span>
                      <Icon className="h-4 w-4 text-cyan-300" />
                    </div>
                    <div className="mt-3 text-2xl font-bold text-white">{value}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-6">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 text-sm text-slate-300">Weekly progress</div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={detailProgress}>
                        <defs>
                          <linearGradient id="memberArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                        <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                        <Legend />
                        <Area dataKey="calories_in" stroke="#22d3ee" fill="url(#memberArea)" />
                        <LineChart />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 text-sm text-slate-300">Movement trend</div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={detailProgress}>
                        <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                        <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                        <Legend />
                        <Line type="monotone" dataKey="steps" stroke="#60a5fa" strokeWidth={3} dot={false} />
                        <Line type="monotone" dataKey="workout_minutes" stroke="#34d399" strokeWidth={3} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <h3 className="font-semibold text-white">Profile</h3>
                  <div className="mt-4 space-y-2 text-sm text-slate-300">
                    <div>Age: {selectedUser.profile?.age || '--'}</div>
                    <div>Height: {selectedUser.profile?.height || '--'} cm</div>
                    <div>Weight: {selectedUser.profile?.weight || '--'} kg</div>
                    <div>Goal: {selectedUser.profile?.fitness_goal ? selectedUser.profile.fitness_goal.replace('_', ' ') : 'pending'}</div>
                    <div>Diet: {selectedUser.profile?.recommended_diet || 'pending'}</div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <h3 className="font-semibold text-white">Recent AI reports</h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-300">
                    {(selectedUser.reports || []).slice(0, 3).map((report) => (
                      <div key={report.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
                        <div className="text-xs uppercase tracking-[0.24em] text-slate-500">{report.report_type}</div>
                        <div className="mt-2 text-slate-300">{report.date}</div>
                      </div>
                    ))}
                    {!(selectedUser.reports || []).length ? <div className="text-slate-500">No reports yet.</div> : null}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <h3 className="font-semibold text-white">Recent meals</h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-300">
                    {selectedUser.meals.slice(0, 5).map((meal) => (
                      <div key={meal.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-3 py-3">
                        <span>{meal.name}</span>
                        <span>{meal.calories} kcal</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <h3 className="font-semibold text-white">Recent workouts</h3>
                  <div className="mt-4 space-y-3 text-sm text-slate-300">
                    {selectedUser.exercises.slice(0, 5).map((exercise) => (
                      <div key={exercise.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-3 py-3">
                        <span>{exercise.name}</span>
                        <span>{exercise.duration} min</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[420px] items-center justify-center rounded-[28px] border border-dashed border-white/15 text-center text-slate-500">
              Select a member to open their full profile and progress view.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Users;
