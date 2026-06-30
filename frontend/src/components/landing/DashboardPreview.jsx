import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Flame, Activity, TrendingUp, Dumbbell, Apple } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const mockData = [
  { name: 'Mon', calories: 2100, burned: 1800 },
  { name: 'Tue', calories: 2300, burned: 2100 },
  { name: 'Wed', calories: 1950, burned: 2200 },
  { name: 'Thu', calories: 2400, burned: 1900 },
  { name: 'Fri', calories: 2200, burned: 2300 },
  { name: 'Sat', calories: 2600, burned: 1500 },
  { name: 'Sun', calories: 2000, burned: 2000 },
];

const heartRateData = [
  { time: '00:00', bpm: 62 },
  { time: '04:00', bpm: 58 },
  { time: '08:00', bpm: 72 },
  { time: '12:00', bpm: 85 },
  { time: '16:00', bpm: 78 },
  { time: '20:00', bpm: 68 },
  { time: '23:59', bpm: 60 },
];

const DashboardPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="dashboard" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-blue opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-secondary text-sm font-semibold tracking-wider uppercase mb-4">
            Dashboard Preview
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl font-bold text-white mb-6">
            Powerful <span className="text-gradient-purple">Analytics</span> at Your Fingertips
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Intuitive dashboards designed for trainers and admins. Monitor, analyze, and optimize health outcomes in real-time.
          </p>
        </motion.div>

        {/* Trainer Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Trainer Dashboard</h3>
          </div>
          
          <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/10">
            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Users, label: 'Active Clients', value: '24', color: 'text-purple-400' },
                { icon: Flame, label: 'Calories Burned', value: '12,450', color: 'text-orange-400' },
                { icon: Activity, label: 'Avg Heart Rate', value: '72 BPM', color: 'text-red-400' },
                { icon: TrendingUp, label: 'Progress', value: '+18%', color: 'text-green-400' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-xl p-4"
                >
                  <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-dark-400 text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass rounded-xl p-4">
                <h4 className="text-white font-semibold mb-4 text-sm">Calories In vs Out</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={mockData}>
                    <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1a1a22', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '8px' }}
                      itemStyle={{ color: '#e1e1e4' }}
                    />
                    <Bar dataKey="calories" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="burned" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="glass rounded-xl p-4">
                <h4 className="text-white font-semibold mb-4 text-sm">Heart Rate Trends</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={heartRateData}>
                    <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1a1a22', border: '1px solid rgba(6, 182, 212, 0.3)', borderRadius: '8px' }}
                      itemStyle={{ color: '#e1e1e4' }}
                    />
                    <Area type="monotone" dataKey="bpm" stroke="#06b6d4" fill="rgba(6, 182, 212, 0.2)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Admin Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Apple className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Admin Analytics Panel</h3>
          </div>
          
          <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Total Users', value: '1,248', change: '+12%', color: 'bg-purple-500/20 text-purple-400' },
                { label: 'Meals Logged', value: '45,672', change: '+8%', color: 'bg-cyan-500/20 text-cyan-400' },
                { label: 'Workouts', value: '23,891', change: '+15%', color: 'bg-green-500/20 text-green-400' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                  className="glass-card rounded-xl p-5"
                >
                  <div className="text-dark-400 text-sm mb-1">{stat.label}</div>
                  <div className="flex items-end justify-between">
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <span className={`text-xs px-2 py-1 rounded-full ${stat.color}`}>{stat.change}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Activity Feed */}
            <div className="glass rounded-xl p-4">
              <h4 className="text-white font-semibold mb-4 text-sm">Recent Activity</h4>
              <div className="space-y-3">
                {[
                  { user: 'Sarah Johnson', action: 'completed workout', time: '2 min ago', icon: Dumbbell, color: 'text-cyan-400' },
                  { user: 'Mike Chen', action: 'logged meal', time: '5 min ago', icon: Apple, color: 'text-green-400' },
                  { user: 'Emma Davis', action: 'updated weight', time: '12 min ago', icon: TrendingUp, color: 'text-purple-400' },
                  { user: 'Alex Turner', action: 'heart rate alert', time: '18 min ago', icon: Activity, color: 'text-red-400' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.9 + i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${item.color}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <span className="text-white text-sm font-medium">{item.user}</span>
                      <span className="text-dark-400 text-sm"> {item.action}</span>
                    </div>
                    <span className="text-dark-500 text-xs">{item.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;

