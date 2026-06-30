import React, { useEffect, useState } from 'react';
import API from '../../api/api';

const DietRecommendations = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/fitness/recommendation')
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!data || !data.profile) return (
    <div className="text-center py-20">
      <p className="text-gray-600 mb-4">No fitness profile found. Please complete your profile first.</p>
      <a href="/user/fitness-form" className="bg-primary text-white px-6 py-2 rounded-lg">Go to Fitness Form</a>
    </div>
  );

  const { profile, active_plan } = data;

  const dietInfo = {
    'Keto Diet': {
      description: 'High-fat, low-carb diet that puts your body into ketosis.',
      foods: ['Avocado', 'Salmon', 'Eggs', 'Cheese', 'Olive Oil', 'Nuts', 'Leafy Greens'],
      avoid: ['Bread', 'Pasta', 'Sugar', 'Rice', 'Potatoes', 'Fruits (except berries)']
    },
    'DASH Diet': {
      description: 'Dietary Approaches to Stop Hypertension - heart-healthy eating.',
      foods: ['Vegetables', 'Fruits', 'Whole Grains', 'Lean Protein', 'Low-Fat Dairy', 'Nuts'],
      avoid: ['Sodium', 'Red Meat', 'Sweets', 'Sugar-Sweetened Beverages']
    },
    'Intermittent Fasting': {
      description: 'Eating pattern that cycles between periods of fasting and eating.',
      foods: ['Whole Foods', 'Lean Protein', 'Vegetables', 'Healthy Fats', 'Complex Carbs'],
      avoid: ['Processed Foods', 'Sugar', 'Excessive Snacking']
    },
    'OMAD': {
      description: 'One Meal A Day - extreme calorie restriction approach.',
      foods: ['Nutrient-Dense Foods', 'Lean Protein', 'Vegetables', 'Whole Grains', 'Healthy Fats'],
      avoid: ['Empty Calories', 'Junk Food', 'Sugary Drinks', 'Processed Foods']
    },
    'Balanced Diet': {
      description: 'Well-rounded nutrition with balanced macronutrients.',
      foods: ['Fruits', 'Vegetables', 'Whole Grains', 'Lean Protein', 'Dairy', 'Healthy Fats'],
      avoid: ['Excessive Sugar', 'Trans Fats', 'Processed Foods', 'Alcohol']
    }
  };

  const info = dietInfo[active_plan?.plan_name] || dietInfo['Balanced Diet'];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Your AI Diet Plan</h2>
      
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-xl">
        <h3 className="text-2xl font-bold mb-2">{active_plan?.plan_name || profile.recommended_diet}</h3>
        <p className="opacity-90">{active_plan?.description || info.description}</p>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/20 rounded-lg p-3">
            <div className="text-2xl font-bold">{profile.recommended_calories}</div>
            <div className="text-sm">Daily Calories</div>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <div className="text-2xl font-bold">{Math.round(profile.recommended_calories * (active_plan?.protein_ratio || 0.3) / 4)}g</div>
            <div className="text-sm">Protein</div>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <div className="text-2xl font-bold">{Math.round(profile.recommended_calories * (active_plan?.carbs_ratio || 0.4) / 4)}g</div>
            <div className="text-sm">Carbs</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-green-600 mb-4">✅ Recommended Foods</h3>
          <ul className="space-y-2">
            {info.foods.map((food, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                {food}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-red-600 mb-4">❌ Foods to Limit</h3>
          <ul className="space-y-2">
            {info.avoid.map((food, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                {food}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-bold mb-4">Health Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xl font-bold text-primary">{profile.bmi}</div>
            <div className="text-xs text-gray-600">BMI</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xl font-bold text-secondary">{profile.bmr}</div>
            <div className="text-xs text-gray-600">BMR</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xl font-bold text-orange-500">{profile.tdee}</div>
            <div className="text-xs text-gray-600">TDEE</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xl font-bold text-purple-600">{profile.bmi_category}</div>
            <div className="text-xs text-gray-600">Category</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietRecommendations;

