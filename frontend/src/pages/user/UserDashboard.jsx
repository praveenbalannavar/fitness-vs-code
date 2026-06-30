import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Apple,
  Bot,
  Camera,
  Flame,
  HeartPulse,
  LineChart,
  MessageSquare,
  MoonStar,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
  UtensilsCrossed,
  Waves,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from 'recharts';

import { useAuth } from '../../context/AuthContext';
import API from '../../api/api';

const emptyProfile = {
  age: '',
  height: '',
  weight: '',
  gender: 'male',
  activity_level: 'moderate',
  fitness_goal: 'maintain',
};

const emptyMeal = {
  name: '',
  calories: '',
  protein: '',
  carbs: '',
  fats: '',
  meal_type: 'breakfast',
};

const emptyExercise = {
  name: '',
  duration: '',
  calories_burned: '',
  steps: '',
  intensity: 'moderate',
};

const defaultChat = [
  {
    role: 'assistant',
    text: 'I am your FitAI coach. Ask about protein, weight loss, recovery, or what to eat around training.',
  },
];

const formatShortDate = (value) => {
  const parsed = new Date(value);
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const UserDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [profileForm, setProfileForm] = useState(emptyProfile);
  const [mealForm, setMealForm] = useState(emptyMeal);
  const [exerciseForm, setExerciseForm] = useState(emptyExercise);
  const [mealAnalysisForm, setMealAnalysisForm] = useState({ meal_name: '', notes: '', image_name: '' });
  const [mealAnalysis, setMealAnalysis] = useState(null);
  const [chatMessages, setChatMessages] = useState(defaultChat);
  const [chatInput, setChatInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingMeal, setSavingMeal] = useState(false);
  const [savingExercise, setSavingExercise] = useState(false);
  const [analyzingMeal, setAnalyzingMeal] = useState(false);
  const [chatting, setChatting] = useState(false);
  const [refreshingReport, setRefreshingReport] = useState(false);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await API.get('/fitness/dashboard');
      setDashboard(res.data);
      if (res.data.profile) {
        setProfileForm({
          age: res.data.profile.age ?? '',
          height: res.data.profile.height ?? '',
          weight: res.data.profile.weight ?? '',
          gender: res.data.profile.gender ?? 'male',
          activity_level: res.data.profile.activity_level ?? 'moderate',
          fitness_goal: res.data.profile.fitness_goal ?? 'maintain',
        });
      }
    } catch (err) {
      setDashboard(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const chartData = useMemo(
    () => (dashboard?.progress || []).map((entry) => ({ ...entry, shortDate: formatShortDate(entry.date) })),
    [dashboard]
  );

  const streakEstimate = useMemo(() => {
    return chartData.reduce((count, entry) => (entry.workout_minutes > 0 || entry.steps > 0 ? count + 1 : count), 0);
  }, [chartData]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await API.post('/fitness/calculate', {
        ...profileForm,
        age: Number(profileForm.age),
        height: Number(profileForm.height),
        weight: Number(profileForm.weight),
      });
      await fetchDashboard();
    } finally {
      setSavingProfile(false);
    }
  };

  const handleMealSubmit = async (e) => {
    e.preventDefault();
    setSavingMeal(true);
    try {
      await API.post('/user/meals', {
        ...mealForm,
        calories: Number(mealForm.calories),
        protein: Number(mealForm.protein || 0),
        carbs: Number(mealForm.carbs || 0),
        fats: Number(mealForm.fats || 0),
      });
      setMealForm(emptyMeal);
      await fetchDashboard();
    } finally {
      setSavingMeal(false);
    }
  };

  const handleExerciseSubmit = async (e) => {
    e.preventDefault();
    setSavingExercise(true);
    try {
      await API.post('/user/exercises', {
        ...exerciseForm,
        duration: Number(exerciseForm.duration),
        calories_burned: Number(exerciseForm.calories_burned),
        steps: Number(exerciseForm.steps || 0),
      });
      setExerciseForm(emptyExercise);
      await fetchDashboard();
    } finally {
      setSavingExercise(false);
    }
  };

  const handleMealAnalysis = async (e) => {
    e.preventDefault();
    setAnalyzingMeal(true);
    try {
      const res = await API.post('/fitness/meal-analysis', mealAnalysisForm);
      setMealAnalysis(res.data);
    } finally {
      setAnalyzingMeal(false);
    }
  };

  const handleMealFile = (e) => {
    const file = e.target.files?.[0];
    setMealAnalysisForm((current) => ({
      ...current,
      image_name: file ? file.name : '',
    }));
  };

  const handleChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { role: 'user', text: chatInput };
    setChatMessages((current) => [...current, userMessage]);
    setChatInput('');
    setChatting(true);
    try {
      const res = await API.post('/fitness/chat', { message: userMessage.text });
      setChatMessages((current) => [...current, { role: 'assistant', text: res.data.reply }]);
    } finally {
      setChatting(false);
    }
  };

  const refreshReport = async () => {
    setRefreshingReport(true);
    try {
      await API.get('/fitness/report');
      await fetchDashboard();
    } finally {
      setRefreshingReport(false);
    }
  };

  if (loading) {
    return <div className="py-24 text-center text-slate-300">Loading your AI fitness workspace...</div>;
  }

  const profile = dashboard?.profile;
  const plan = dashboard?.active_plan;
  const today = dashboard?.today || { calories_in: 0, calories_out: 0, steps: 0, workout_minutes: 0 };
  const report = dashboard?.report;

  return (
    <div className="space-y-8 pb-12">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.95),rgba(3,7,18,0.92)_42%,rgba(6,78,59,0.95))] p-8"
      >
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
              <Sparkles className="h-4 w-4" />
              Member AI dashboard
            </div>
            <h1 className="mt-5 font-poppins text-4xl font-bold text-white sm:text-5xl">
              {user?.username}, your training system is
              {' '}
              <span className="text-gradient">dialed in</span>
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Track your body metrics, nutrition, workouts, and coach insights in one premium workspace designed to feel like a real fitness product.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="glass-card p-5">
                <div className="metric-label">Daily target</div>
                <div className="mt-3 text-3xl font-bold text-white">{profile?.recommended_calories || '--'}</div>
                <div className="mt-1 text-sm text-slate-400">recommended calories</div>
              </div>
              <div className="glass-card p-5">
                <div className="metric-label">Workout streak</div>
                <div className="mt-3 text-3xl font-bold text-white">{streakEstimate}/7</div>
                <div className="mt-1 text-sm text-slate-400">active days this week</div>
              </div>
              <div className="glass-card p-5">
                <div className="metric-label">Current goal</div>
                <div className="mt-3 text-2xl font-bold text-white">
                  {profile?.fitness_goal ? profile.fitness_goal.replace('_', ' ') : 'Set profile'}
                </div>
                <div className="mt-1 text-sm text-slate-400">AI plan direction</div>
              </div>
            </div>
          </div>

          <div className="section-shell border-white/10 bg-slate-950/50">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Recovery pulse</p>
                <h2 className="mt-3 font-poppins text-2xl font-semibold text-white">Today at a glance</h2>
              </div>
              <HeartPulse className="h-8 w-8 text-cyan-300" />
            </div>
            <div className="mt-6 space-y-4">
              {[
                ['Calories in', `${Math.round(today.calories_in)} kcal`, Flame],
                ['Calories out', `${Math.round(today.calories_out)} kcal`, Activity],
                ['Steps', `${today.steps}`, TrendingUp],
                ['Workout time', `${today.workout_minutes} min`, Waves],
              ].map(([label, value, Icon]) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm text-slate-300">{label}</span>
                  </div>
                  <span className="font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'BMI', value: profile?.bmi || '--', note: profile?.bmi_category || 'Awaiting profile', icon: Target },
          { label: 'BMR', value: profile?.bmr || '--', note: 'resting burn', icon: MoonStar },
          { label: 'TDEE', value: profile?.tdee || '--', note: 'daily expenditure', icon: LineChart },
          { label: 'Diet plan', value: plan?.plan_name || profile?.recommended_diet || '--', note: 'current recommendation', icon: Apple },
        ].map((item) => (
          <div key={item.label} className="metric-card">
            <div className="flex items-start justify-between">
              <div className="metric-label">{item.label}</div>
              <item.icon className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="mt-4 text-3xl font-bold text-white">{item.value}</div>
            <div className="mt-2 text-sm text-slate-400">{item.note}</div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">Onboarding and recalibration</div>
              <h2 className="panel-title mt-2">Fitness profile</h2>
            </div>
            <Bot className="h-6 w-6 text-cyan-300" />
          </div>

          <form onSubmit={handleProfileSubmit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="label">Age</label>
              <input className="input-shell" type="number" value={profileForm.age} onChange={(e) => setProfileForm({ ...profileForm, age: e.target.value })} required />
            </div>
            <div>
              <label className="label">Gender</label>
              <select className="input-shell" value={profileForm.gender} onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="label">Height (cm)</label>
              <input className="input-shell" type="number" value={profileForm.height} onChange={(e) => setProfileForm({ ...profileForm, height: e.target.value })} required />
            </div>
            <div>
              <label className="label">Weight (kg)</label>
              <input className="input-shell" type="number" value={profileForm.weight} onChange={(e) => setProfileForm({ ...profileForm, weight: e.target.value })} required />
            </div>
            <div>
              <label className="label">Activity level</label>
              <select className="input-shell" value={profileForm.activity_level} onChange={(e) => setProfileForm({ ...profileForm, activity_level: e.target.value })}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="very_active">Very active</option>
              </select>
            </div>
            <div>
              <label className="label">Goal</label>
              <select className="input-shell" value={profileForm.fitness_goal} onChange={(e) => setProfileForm({ ...profileForm, fitness_goal: e.target.value })}>
                <option value="lose_weight">Lose weight</option>
                <option value="maintain">Maintain</option>
                <option value="gain_muscle">Gain muscle</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button type="submit" disabled={savingProfile} className="btn-primary w-full py-3.5 disabled:opacity-70">
                {savingProfile ? 'Updating AI plan...' : 'Generate AI fitness plan'}
              </button>
            </div>
          </form>
        </div>

        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">Nutrition strategy</div>
              <h2 className="panel-title mt-2">Diet recommendation</h2>
            </div>
            <UtensilsCrossed className="h-6 w-6 text-emerald-300" />
          </div>

          <div className="rounded-[28px] border border-emerald-400/15 bg-emerald-400/8 p-5">
            <div className="text-sm uppercase tracking-[0.28em] text-emerald-200/80">Active plan</div>
            <h3 className="mt-3 font-poppins text-3xl font-semibold text-white">{plan?.plan_name || 'Create your profile'}</h3>
            <p className="mt-3 text-sm text-slate-300">{plan?.description || 'We will generate a tailored plan once your body data is entered.'}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="metric-label">Target calories</div>
                <div className="mt-2 text-2xl font-bold text-white">{plan?.daily_calories || '--'}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="metric-label">Protein split</div>
                <div className="mt-2 text-2xl font-bold text-white">{Math.round((plan?.protein_ratio || 0.3) * 100)}%</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="metric-label">Carb split</div>
                <div className="mt-2 text-2xl font-bold text-white">{Math.round((plan?.carbs_ratio || 0.4) * 100)}%</div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {(dashboard?.exercise_suggestions || []).map((suggestion) => (
              <div key={suggestion.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{suggestion.name}</h3>
                    <p className="text-sm text-slate-400">{suggestion.focus}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <div>{suggestion.duration} min</div>
                    <div className="capitalize text-slate-500">{suggestion.intensity}</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-cyan-100/85">{suggestion.coach_note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">Weekly visibility</div>
              <h2 className="panel-title mt-2">Progress tracking</h2>
            </div>
            <TrendingUp className="h-6 w-6 text-cyan-300" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="mb-3 text-sm text-slate-300">Calories in vs out</div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="inGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.04} />
                      </linearGradient>
                      <linearGradient id="outGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34d399" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#34d399" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                    <Legend />
                    <Area type="monotone" dataKey="calories_in" name="Calories In" stroke="#22d3ee" fill="url(#inGradient)" />
                    <Area type="monotone" dataKey="calories_out" name="Calories Out" stroke="#34d399" fill="url(#outGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="mb-3 text-sm text-slate-300">Steps and workout minutes</div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <ReLineChart data={chartData}>
                    <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis dataKey="shortDate" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '16px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="steps" stroke="#60a5fa" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="workout_minutes" stroke="#f59e0b" strokeWidth={3} dot={false} />
                  </ReLineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">AI coach report</div>
              <h2 className="panel-title mt-2">Daily summary</h2>
            </div>
            <button onClick={refreshReport} className="btn-secondary px-4 py-2 text-sm">
              {refreshingReport ? 'Refreshing...' : 'Refresh report'}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Net calories', report?.summary?.net_calories ?? 0],
              ['Protein', `${Math.round(report?.summary?.protein ?? 0)}g`],
              ['Steps', report?.summary?.steps ?? 0],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="metric-label">{label}</div>
                <div className="mt-2 text-2xl font-bold text-white">{value}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-[28px] border border-white/10 bg-slate-950/50 p-5">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-300">
              {report?.report || 'Generate your first AI report by refreshing once your meals and workouts are logged.'}
            </pre>
          </div>

          <div className="mt-5 grid gap-3">
            {(dashboard?.coach_notes || []).map((note) => (
              <div key={note} className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">Nutrition logging</div>
              <h2 className="panel-title mt-2">Meals and AI meal analysis</h2>
            </div>
            <Camera className="h-6 w-6 text-cyan-300" />
          </div>

          <form onSubmit={handleMealSubmit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="label">Meal name</label>
              <input className="input-shell" value={mealForm.name} onChange={(e) => setMealForm({ ...mealForm, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Meal type</label>
              <select className="input-shell" value={mealForm.meal_type} onChange={(e) => setMealForm({ ...mealForm, meal_type: e.target.value })}>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
              </select>
            </div>
            <div>
              <label className="label">Calories</label>
              <input className="input-shell" type="number" value={mealForm.calories} onChange={(e) => setMealForm({ ...mealForm, calories: e.target.value })} required />
            </div>
            <div>
              <label className="label">Protein (g)</label>
              <input className="input-shell" type="number" value={mealForm.protein} onChange={(e) => setMealForm({ ...mealForm, protein: e.target.value })} />
            </div>
            <div>
              <label className="label">Carbs (g)</label>
              <input className="input-shell" type="number" value={mealForm.carbs} onChange={(e) => setMealForm({ ...mealForm, carbs: e.target.value })} />
            </div>
            <div>
              <label className="label">Fats (g)</label>
              <input className="input-shell" type="number" value={mealForm.fats} onChange={(e) => setMealForm({ ...mealForm, fats: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <button type="submit" disabled={savingMeal} className="btn-primary w-full py-3.5 disabled:opacity-70">
                {savingMeal ? 'Logging meal...' : 'Log meal'}
              </button>
            </div>
          </form>

          <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5">
            <h3 className="font-semibold text-white">Meal image analysis</h3>
            <p className="mt-2 text-sm text-slate-400">Upload a meal image name and context for a quick AI-style nutrition read.</p>
            <form onSubmit={handleMealAnalysis} className="mt-5 grid gap-4">
              <div>
                <label className="label">Meal label</label>
                <input className="input-shell" value={mealAnalysisForm.meal_name} onChange={(e) => setMealAnalysisForm({ ...mealAnalysisForm, meal_name: e.target.value })} placeholder="Grilled chicken rice bowl" required />
              </div>
              <div>
                <label className="label">Upload image</label>
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/50 px-4 py-4 text-sm text-slate-300">
                  <Upload className="h-4 w-4 text-cyan-300" />
                  <span>{mealAnalysisForm.image_name || 'Choose meal image'}</span>
                  <input type="file" accept="image/*" onChange={handleMealFile} className="hidden" />
                </label>
              </div>
              <div>
                <label className="label">Notes</label>
                <textarea className="input-shell min-h-[110px]" value={mealAnalysisForm.notes} onChange={(e) => setMealAnalysisForm({ ...mealAnalysisForm, notes: e.target.value })} placeholder="Portion size, ingredients, cooking style..." />
              </div>
              <button type="submit" disabled={analyzingMeal} className="btn-secondary py-3">
                {analyzingMeal ? 'Analyzing...' : 'Analyze meal'}
              </button>
            </form>

            {mealAnalysis ? (
              <div className="mt-5 rounded-2xl border border-emerald-400/15 bg-emerald-400/10 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{mealAnalysis.meal_name}</div>
                    <div className="text-sm text-emerald-100">{mealAnalysis.verdict}</div>
                  </div>
                  <div className="text-right text-white">
                    <div className="text-2xl font-bold">{mealAnalysis.estimated_calories}</div>
                    <div className="text-xs text-emerald-100">estimated kcal</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-200">{mealAnalysis.guidance}</p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="panel">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="metric-label">Training logs</div>
              <h2 className="panel-title mt-2">Exercise tracking and coach chat</h2>
            </div>
            <MessageSquare className="h-6 w-6 text-cyan-300" />
          </div>

          <form onSubmit={handleExerciseSubmit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="label">Workout name</label>
              <input className="input-shell" value={exerciseForm.name} onChange={(e) => setExerciseForm({ ...exerciseForm, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Intensity</label>
              <select className="input-shell" value={exerciseForm.intensity} onChange={(e) => setExerciseForm({ ...exerciseForm, intensity: e.target.value })}>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="label">Duration (min)</label>
              <input className="input-shell" type="number" value={exerciseForm.duration} onChange={(e) => setExerciseForm({ ...exerciseForm, duration: e.target.value })} required />
            </div>
            <div>
              <label className="label">Calories burned</label>
              <input className="input-shell" type="number" value={exerciseForm.calories_burned} onChange={(e) => setExerciseForm({ ...exerciseForm, calories_burned: e.target.value })} required />
            </div>
            <div className="md:col-span-2">
              <label className="label">Steps</label>
              <input className="input-shell" type="number" value={exerciseForm.steps} onChange={(e) => setExerciseForm({ ...exerciseForm, steps: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <button type="submit" disabled={savingExercise} className="btn-primary w-full py-3.5 disabled:opacity-70">
                {savingExercise ? 'Saving workout...' : 'Log workout'}
              </button>
            </div>
          </form>

          <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-950/50 p-5">
            <h3 className="font-semibold text-white">AI coach chat</h3>
            <div className="scrollbar-thin mt-4 h-72 space-y-3 overflow-y-auto pr-2">
              {chatMessages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                    message.role === 'assistant'
                      ? 'bg-white/7 text-slate-200'
                      : 'ml-auto bg-cyan-400/15 text-cyan-100'
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleChat} className="mt-4 flex gap-3">
              <input
                className="input-shell flex-1"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about protein, fat loss, recovery, or meals..."
              />
              <button type="submit" disabled={chatting} className="btn-secondary px-5">
                {chatting ? '...' : 'Send'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel">
          <h2 className="panel-title">Recent meals</h2>
          <div className="mt-5 space-y-3">
            {(dashboard?.recent_meals || []).length ? (
              dashboard.recent_meals.map((meal) => (
                <div key={meal.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <div className="font-medium text-white">{meal.name}</div>
                    <div className="text-sm capitalize text-slate-400">{meal.meal_type}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-white">{meal.calories} kcal</div>
                    <div className="text-xs text-slate-500">{meal.date}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center text-slate-500">
                Log your first meal to start nutrition tracking.
              </div>
            )}
          </div>
        </div>

        <div className="panel">
          <h2 className="panel-title">Recent exercises</h2>
          <div className="mt-5 space-y-3">
            {(dashboard?.recent_exercises || []).length ? (
              dashboard.recent_exercises.map((exercise) => (
                <div key={exercise.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <div className="font-medium text-white">{exercise.name}</div>
                    <div className="text-sm text-slate-400">
                      {exercise.duration} min
                      {' '}
                      •
                      {' '}
                      {exercise.intensity}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-white">{exercise.calories_burned} kcal</div>
                    <div className="text-xs text-slate-500">{exercise.steps} steps</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center text-slate-500">
                Log your first workout to start activity tracking.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserDashboard;
