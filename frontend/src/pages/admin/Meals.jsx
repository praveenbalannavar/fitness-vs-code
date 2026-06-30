import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/api';

const Meals = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    API.get('/admin/meals').then(res => setMeals(res.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Meals</h2>
        <Link to="/admin/dashboard" className="text-secondary hover:underline">Back to Dashboard</Link>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 font-semibold">ID</th>
              <th className="p-4 font-semibold">User ID</th>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Calories</th>
              <th className="p-4 font-semibold">Protein</th>
              <th className="p-4 font-semibold">Carbs</th>
              <th className="p-4 font-semibold">Fats</th>
              <th className="p-4 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {meals.map(m => (
              <tr key={m.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{m.id}</td>
                <td className="p-4">{m.user_id}</td>
                <td className="p-4">{m.name}</td>
                <td className="p-4 capitalize">{m.meal_type}</td>
                <td className="p-4">{m.calories}</td>
                <td className="p-4">{m.protein}g</td>
                <td className="p-4">{m.carbs}g</td>
                <td className="p-4">{m.fats}g</td>
                <td className="p-4 text-sm text-gray-500">{m.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Meals;
