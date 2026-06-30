import React, { useState, useEffect } from 'react';
import API from '../../api/api';

const MealLogger = () => {
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    meal_type: 'breakfast'
  });

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = () => {
    API.get('/user/meals').then(res => setMeals(res.data)).catch(console.error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/meals', form);
      setForm({ name: '', calories: '', protein: '', carbs: '', fats: '', meal_type: 'breakfast' });
      fetchMeals();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add meal');
    }
  };

  const totals = meals.reduce((acc, m) => ({
    calories: acc.calories + m.calories,
    protein: acc.protein + m.protein,
    carbs: acc.carbs + m.carbs,
    fats: acc.fats + m.fats
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Meal Logger</h2>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-primary">{totals.calories.toFixed(0)}</div>
          <div className="text-sm text-gray-600">Total Calories</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-blue-500">{totals.protein.toFixed(1)}g</div>
          <div className="text-sm text-gray-600">Protein</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-orange-500">{totals.carbs.toFixed(1)}g</div>
          <div className="text-sm text-gray-600">Carbs</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md text-center">
          <div className="text-2xl font-bold text-yellow-500">{totals.fats.toFixed(1)}g</div>
          <div className="text-sm text-gray-600">Fats</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-bold mb-4">Add Meal</h3>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
          <input type="text" placeholder="Meal name" className="border rounded-lg px-4 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input type="number" placeholder="Calories" className="border rounded-lg px-4 py-2" value={form.calories} onChange={e => setForm({...form, calories: e.target.value})} required />
          <select className="border rounded-lg px-4 py-2" value={form.meal_type} onChange={e => setForm({...form, meal_type: e.target.value})}>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
          <input type="number" placeholder="Protein (g)" className="border rounded-lg px-4 py-2" value={form.protein} onChange={e => setForm({...form, protein: e.target.value})} />
          <input type="number" placeholder="Carbs (g)" className="border rounded-lg px-4 py-2" value={form.carbs} onChange={e => setForm({...form, carbs: e.target.value})} />
          <input type="number" placeholder="Fats (g)" className="border rounded-lg px-4 py-2" value={form.fats} onChange={e => setForm({...form, fats: e.target.value})} />
          <button type="submit" className="md:col-span-3 bg-primary text-white py-2 rounded-lg hover:bg-green-600 transition font-semibold">Add Meal</button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Type</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Calories</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">P/C/F</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {meals.map(meal => (
              <tr key={meal.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{meal.name}</td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs capitalize">{meal.meal_type}</span></td>
                <td className="px-6 py-4 font-semibold">{meal.calories} kcal</td>
                <td className="px-6 py-4 text-sm text-gray-600">{meal.protein}g / {meal.carbs}g / {meal.fats}g</td>
                <td className="px-6 py-4 text-sm text-gray-500">{meal.date}</td>
              </tr>
            ))}
            {meals.length === 0 && (
              <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No meals logged yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MealLogger;

