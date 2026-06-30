content = r'''import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = () => {
    API.get("/admin/users").then(res => setUsers(res.data)).catch(console.error);
  };

  const viewUserDetail = async (userId) => {
    try {
      const res = await API.get(`/admin/users/${userId}`);
      setSelectedUser(res.data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Users Management</h2>
        <Link to="/admin/dashboard" className="text-secondary hover:underline">Back to Dashboard</Link>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr><th className="p-4 font-semibold">ID</th><th className="p-4 font-semibold">Username</th><th className="p-4 font-semibold">Email</th><th className="p-4 font-semibold">Role</th><th className="p-4 font-semibold">BMI</th><th className="p-4 font-semibold">Diet Plan</th><th className="p-4 font-semibold">Actions</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="p-4">{u.id}</td>
                <td className="p-4">{u.username}</td>
                <td className="p-4">{u.email}</td>
                <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-semibold ${u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>{u.role}</span></td>
                <td className="p-4">{u.profile ? u.profile.bmi?.toFixed(1) : "-"}</td>
                <td className="p-4">{u.profile ? u.profile.recommended_diet : "-"}</td>
                <td className="p-4"><button onClick={() => viewUserDetail(u.id)} className="text-secondary hover:underline text-sm">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">User: {selectedUser.user.username}</h3>
            <button onClick={() => setSelectedUser(null)} className="text-gray-500 hover:text-gray-700 text-xl">x</button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Profile</h4>
              {selectedUser.profile ? (
                <div className="text-sm space-y-1 text-gray-700">
                  <p>Age: {selectedUser.profile.age}</p>
                  <p>Height: {selectedUser.profile.height} cm</p>
                  <p>Weight: {selectedUser.profile.weight} kg</p>
                  <p>Gender: {selectedUser.profile.gender}</p>
                  <p>Activity: {selectedUser.profile.activity_level}</p>
                  <p>Goal: {selectedUser.profile.fitness_goal}</p>
                  <p>BMI: {selectedUser.profile.bmi} ({selectedUser.profile.bmi_category})</p>
                  <p>BMR: {selectedUser.profile.bmr}</p>
                  <p>TDEE: {selectedUser.profile.tdee}</p>
                  <p>Calories: {selectedUser.profile.recommended_calories}</p>
                  <p>Diet: {selectedUser.profile.recommended_diet}</p>
                </div>
              ) : <p className="text-gray-500">No fitness profile.</p>}
            </div>
            <div>
              <h4 className="font-semibold mb-2">Meals ({selectedUser.meals.length})</h4>
              <div className="max-h-40 overflow-y-auto text-sm space-y-1">
                {selectedUser.meals.slice(0, 10).map(m => (
                  <div key={m.id} className="flex justify-between border-b py-1"><span>{m.name} ({m.meal_type})</span><span>{m.calories} kcal</span></div>
                ))}
              </div>
              <h4 className="font-semibold mb-2 mt-4">Exercises ({selectedUser.exercises.length})</h4>
              <div className="max-h-40 overflow-y-auto text-sm space-y-1">
                {selectedUser.exercises.slice(0, 10).map(e => (
                  <div key={e.id} className="flex justify-between border-b py-1"><span>{e.name} ({e.duration} min)</span><span>{e.calories_burned} kcal</span></div>
                ))}
              </div>
          </div>
      )}
    </div>
  );
};

export default Users;
'''

    f.write(content)
print('Done')
