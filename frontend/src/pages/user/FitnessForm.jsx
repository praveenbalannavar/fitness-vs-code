import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/api';

const FitnessForm = () => {
  const [form, setForm] = useState({
    age: '',
    height: '',
    weight: '',
    gender: 'male',
    activity_level: 'moderate',
    fitness_goal: 'maintain'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/fitness/profile').then(res => {
      const p = res.data;
      setForm({
        age: p.age,
        height: p.height,
        weight: p.weight,
        gender: p.gender,
        activity_level: p.activity_level,
        fitness_goal: p.fitness_goal
      });
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/fitness/calculate', form);
      setResult(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to calculate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Fitness Profile</h2>
      <div className="bg-white p-8 rounded-xl shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Age</label>
              <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.age} onChange={e => setForm({...form, age: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select className="w-full border rounded-lg px-4 py-2" value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Height (cm)</label>
              <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.height} onChange={e => setForm({...form, height: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Weight (kg)</label>
              <input type="number" className="w-full border rounded-lg px-4 py-2" value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Activity Level</label>
              <select className="w-full border rounded-lg px-4 py-2" value={form.activity_level} onChange={e => setForm({...form, activity_level: e.target.value})}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Light Activity</option>
                <option value="moderate">Moderate Activity</option>
                <option value="active">Active</option>
                <option value="very_active">Very Active</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Fitness Goal</label>
              <select className="w-full border rounded-lg px-4 py-2" value={form.fitness_goal} onChange={e => setForm({...form, fitness_goal: e.target.value})}>
                <option value="lose_weight">Lose Weight</option>
                <option value="maintain">Maintain Weight</option>
                <option value="gain_muscle">Gain Muscle</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition disabled:opacity-50">
            {loading ? 'Calculating...' : 'Calculate & Save'}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Your Results</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-sm text-gray-600">BMI</div>
                <div className="text-2xl font-bold text-primary">{result.metrics.bmi}</div>
                <div className="text-sm text-gray-500">{result.metrics.bmi_category}</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-sm text-gray-600">BMR</div>
                <div className="text-2xl font-bold text-secondary">{result.metrics.bmr} kcal</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-sm text-gray-600">TDEE</div>
                <div className="text-2xl font-bold text-orange-500">{result.metrics.tdee} kcal</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-sm text-gray-600">Recommended Calories</div>
                <div className="text-2xl font-bold text-purple-600">{result.metrics.recommended_calories} kcal</div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="text-sm text-gray-600">Recommended Diet</div>
              <div className="text-xl font-bold text-dark">{result.diet_plan.name}</div>
              <div className="text-gray-600 mt-1">{result.diet_plan.description}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FitnessForm;

