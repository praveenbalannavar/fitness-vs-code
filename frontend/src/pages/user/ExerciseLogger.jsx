import React, { useState, useEffect } from 'react';
import API from '../../api/api';

const ExerciseLogger = () => {
  const [exercises, setExercises] = useState([]);
  const [form, setForm] = useState({
    name: '',
    duration: '',
    calories_burned: '',
    steps: '',
    intensity: 'moderate'
  });

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = () => {
    API.get('/user/exercises').then(res => setExercises(res.data)).catch(console.error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/exercises', form);
      setForm({ name: '', duration: '', calories_burned: '', steps: '', intensity: 'moderate' });
      fetchExercises();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add exercise');
    }
  };

  const totals = exercises.reduce((acc, e) => ({
    duration: acc.duration + e.duration,
    calories: acc.calories + e.calories_burned,
    steps: acc.steps + e.steps
  }), { duration: 0, calories: 0, steps: 0 });

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Exercise Logger</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-primary">{totals.duration}</div>
          <div className="text-sm text-gray-600">Minutes</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-secondary">{totals.calories.toFixed(0)}</div>
          <div className="text-sm text-gray-600">Calories Burned</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-orange-500">{totals.steps}</div>
          <div className="text-sm text-gray-600">Steps</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4">Log Exercise</h3>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Exercise Name</label>
            <input type="text" className="w-full border rounded-lg px-4 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Duration (min)</label>
            <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.duration} onChange={e => setForm({...form, duration: parseInt(e.target.value)})} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Calories Burned</label>
            <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.calories_burned} onChange={e => setForm({...form, calories_burned: parseInt(e.target.value)})} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Steps</label>
            <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.steps} onChange={e => setForm({...form, steps: parseInt(e.target.value)})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Intensity</label>
            <select className="w-full border rounded-lg px-4 py-2" value={form.intensity} onChange={e => setForm({...form, intensity: e.target.value})}>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-green-600 transition font-semibold">Add Exercise</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4">Exercise History</h3>
        {exercises.length === 0 ? (
          <p className="text-gray-500">No exercises logged yet.</p>
        ) : (
          <div className="space-y-3">
            {exercises.map(e => (
              <div key={e.id} className="border rounded-lg p-4 flex justify-between items-center">
                <div>
                  <div className="font-semibold">{e.name}</div>
                  <div className="text-sm text-gray-500">{e.date} • {e.duration} min • {e.intensity}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-secondary">{e.calories_burned} kcal</div>
                  <div className="text-xs text-gray-500">{e.steps} steps</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseLogger;

