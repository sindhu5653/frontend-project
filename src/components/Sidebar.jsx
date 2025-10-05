import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getMenuByRole } from '../api/mockApi'
import { getAuthUser } from '../auth/auth'

export default function Sidebar() {
  const user = getAuthUser()
  const role = user?.role

  const { data: menu = [], isLoading } = useQuery(['menu', role], () => getMenuByRole(role), {
    enabled: !!role
  })

  return (
    <aside className="w-64 bg-white border-r">
      <div className="p-4 border-b">
        <strong className="text-lg">App</strong>
        <div className="text-sm text-gray-600">{role}</div>
      </div>

      <nav className="p-4">
        {isLoading && <div>Loading menu...</div>}
        {menu.map((item) => (
          <div key={item.id} className="py-2 px-2 rounded hover:bg-gray-100">
            {item.label}
          </div>
        ))}
      </nav>
    </aside>
  )
}
