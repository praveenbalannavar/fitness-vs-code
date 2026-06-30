import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/api';

const Plans = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    API.get('/admin/plans').then(res => setPlans(res.data)).catch(console.error);
  }, []);

  return (
    <div className='space-y-8'>
      <div className='flex justify-between items-center'>
        <h2 className='text-2xl font-bold'>All Diet Plans</h2>
        <Link to='/admin/dashboard' className='text-secondary hover:underline'>Back to Dashboard</Link>
      </div>

      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {plans.map(p => (
          <div key={p.id} className={`bg-white p-6 rounded-xl shadow-md ${p.is_active ? 'border-2 border-primary' : ''}`}>
            <div className='flex justify-between items-start mb-2'>
              <h3 className='text-lg font-bold'>{p.plan_name}</h3>
              {p.is_active && <span className='bg-primary text-white text-xs px-2 py-1 rounded'>Active</span>}
            </div>
            <p className='text-gray-600 text-sm mb-4'>{p.description}</p>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'><span className='text-gray-500'>User ID:</span><span className='font-medium'>{p.user_id}</span></div>
              <div className='flex justify-between'><span className='text-gray-500'>Daily Calories:</span><span className='font-medium'>{p.daily_calories}</span></div>
              <div className='flex justify-between'><span className='text-gray-500'>Protein:</span><span className='font-medium'>{(p.protein_ratio * 100).toFixed(0)}%</span></div>
              <div className='flex justify-between'><span className='text-gray-500'>Carbs:</span><span className='font-medium'>{(p.carbs_ratio * 100).toFixed(0)}%</span></div>
              <div className='flex justify-between'><span className='text-gray-500'>Fats:</span><span className='font-medium'>{(p.fats_ratio * 100).toFixed(0)}%</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;

