import os

base = "c:/Users/Yeju/OneDrive/Desktop/New folder/frontend/src/pages/admin"

meals = '''import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

const Meals = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    API.get("/admin/meals").then(res => setMeals(res.data)).catch(console.error);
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
  );
};

export default Meals;
'''

exercises = '''import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

const Exercises = () => {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    API.get("/admin/exercises").then(res => setExercises(res.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Exercises</h2>
        <Link to="/admin/dashboard" className="text-secondary hover:underline">Back to Dashboard</Link>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 font-semibold">ID</th>
              <th className="p-4 font-semibold">User ID</th>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Duration</th>
              <th className="p-4 font-semibold">Calories Burned</th>
              <th className="p-4 font-semibold">Steps</th>
              <th className="p-4 font-semibold">Intensity</th>
              <th className="p-4 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map(e => (
              <tr key={e.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{e.id}</td>
                <td className="p-4">{e.user_id}</td>
                <td className="p-4">{e.name}</td>
                <td className="p-4">{e.duration} min</td>
                <td className="p-4">{e.calories_burned}</td>
                <td className="p-4">{e.steps}</td>
                <td className="p-4 capitalize">{e.intensity}</td>
                <td className="p-4 text-sm text-gray-500">{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
};

export default Exercises;
'''

plans = '''import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

const Plans = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    API.get("/admin/plans").then(res => setPlans(res.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Diet Plans</h2>
        <Link to="/admin/dashboard" className="text-secondary hover:underline">Back to Dashboard</Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p.id} className={`bg-white p-6 rounded-xl shadow-md ${p.is_active ? "border-2 border-primary" : ""}`}>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold">{p.plan_name}</h3>
              {p.is_active && <span className="bg-primary text-white text-xs px-2 py-1 rounded">Active</span>}
            </div>
            <p className="text-gray-600 text-sm mb-4">{p.description}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">User ID:</span><span className="font-medium">{p.user_id}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Daily Calories:</span><span className="font-medium">{p.daily_calories}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Protein:</span><span className="font-medium">{(p.protein_ratio * 100).toFixed(0)}%</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Carbs:</span><span className="font-medium">{(p.carbs_ratio * 100).toFixed(0)}%</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Fats:</span><span className="font-medium">{(p.fats_ratio * 100).toFixed(0)}%</span></div>
          </div>
        ))}
      </div>
  );
};

export default Plans;
'''

with open(os.path.join(base, 'Meals.jsx'), 'w') as f:
    f.write(meals)
with open(os.path.join(base, 'Exercises.jsx'), 'w') as f:
    f.write(exercises)
with open(os.path.join(base, 'Plans.jsx'), 'w') as f:
    f.write(plans)

print('All admin pages created successfully')
