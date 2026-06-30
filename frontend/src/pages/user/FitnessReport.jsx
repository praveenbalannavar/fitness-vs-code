import React, { useState, useEffect } from 'react';
import API from '../../api/api';

const FitnessReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = () => {
    setLoading(true);
    API.get('/fitness/report')
      .then(res => {
        setReport(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  if (loading) return <div className="text-center py-20">Generating your AI fitness report...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">AI Fitness Report</h2>
        <button onClick={fetchReport} className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
          Refresh Report
        </button>
      </div>

      {report && (
        <>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <div className="text-2xl font-bold text-primary">{report.summary.calories_in.toFixed(0)}</div>
              <div className="text-sm text-gray-600">Calories In</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <div className="text-2xl font-bold text-secondary">{report.summary.calories_out.toFixed(0)}</div>
              <div className="text-sm text-gray-600">Calories Out</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <div className="text-2xl font-bold text-orange-500">{report.summary.net_calories.toFixed(0)}</div>
              <div className="text-sm text-gray-600">Net Calories</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md text-center">
              <div className="text-2xl font-bold text-purple-600">{report.summary.steps}</div>
              <div className="text-sm text-gray-600">Steps</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Macronutrients</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-xl font-bold text-blue-600">{report.summary.protein.toFixed(1)}g</div>
                <div className="text-sm text-gray-600">Protein</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-xl font-bold text-green-600">{report.summary.carbs.toFixed(1)}g</div>
                <div className="text-sm text-gray-600">Carbs</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-xl font-bold text-yellow-600">{report.summary.fats.toFixed(1)}g</div>
                <div className="text-sm text-gray-600">Fats</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Detailed AI Analysis</h3>
            <div className="markdown-content prose max-w-none whitespace-pre-wrap text-gray-700">
              {report.report}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FitnessReport;

