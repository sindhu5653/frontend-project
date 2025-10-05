import React from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { logout, getAuthUser } from '../auth/auth'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = getAuthUser()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div>
            <span className="mr-4 text-sm">Role: {user?.role}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow">Welcome to the dashboard.</div>
      </div>
    </div>
  )
}
