import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/api';

const Exercises = () => {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    API.get('/admin/exercises').then(res => setExercises(res.data)).catch(console.error);
  }, []);

  return (
    <div className='space-y-8'>
      <div className='flex justify-between items-center'>
        <h2 className='text-2xl font-bold'>All Exercises</h2>
        <Link to='/admin/dashboard' className='text-secondary hover:underline'>Back to Dashboard</Link>
      </div>

      <div className='bg-white rounded-xl shadow-md overflow-hidden'>
        <table className='w-full text-left'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='p-4 font-semibold'>ID</th>
              <th className='p-4 font-semibold'>User ID</th>
              <th className='p-4 font-semibold'>Name</th>
              <th className='p-4 font-semibold'>Duration</th>
              <th className='p-4 font-semibold'>Calories Burned</th>
              <th className='p-4 font-semibold'>Steps</th>
              <th className='p-4 font-semibold'>Intensity</th>
              <th className='p-4 font-semibold'>Date</th>
            </tr>
          </thead>
          <tbody>
            {exercises.map(e => (
              <tr key={e.id} className='border-t hover:bg-gray-50'>
                <td className='p-4'>{e.id}</td>
                <td className='p-4'>{e.user_id}</td>
                <td className='p-4'>{e.name}</td>
                <td className='p-4'>{e.duration} min</td>
                <td className='p-4'>{e.calories_burned}</td>
                <td className='p-4'>{e.steps}</td>
                <td className='p-4 capitalize'>{e.intensity}</td>
                <td className='p-4 text-sm text-gray-500'>{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Exercises;
