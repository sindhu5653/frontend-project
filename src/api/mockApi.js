// Simulated mock API

const users = {
  'super@test.com': { role: 'super-admin' },
  'admin@test.com': { role: 'admin' },
  'emp@test.com': { role: 'employee' }
}

const menus = {
  'super-admin': [
    { id: '1', label: 'Overview' },
    { id: '2', label: 'Users' },
    { id: '3', label: 'Settings' },
    { id: '4', label: 'Admin Panel' }
  ],
  admin: [
    { id: '1', label: 'Overview' },
    { id: '2', label: 'Team' },
    { id: '3', label: 'Reports' }
  ],
  employee: [
    { id: '1', label: 'Overview' },
    { id: '2', label: 'Tasks' }
  ]
}

function delay(ms = 500) {
  return new Promise((res) => setTimeout(res, ms))
}

export async function login(email, password) {
  await delay(600)
  const user = users[email]
  if (!user || password !== 'password') {
    const err = new Error('Invalid credentials. Use password "password" for demo accounts.')
    throw err
  }
  // fake token
  const token = btoa(JSON.stringify({ email, role: user.role, iat: Date.now() }))
  return { token, role: user.role }
}

export async function getMenuByRole(role) {
  await delay(400)
  return menus[role] || []
}
