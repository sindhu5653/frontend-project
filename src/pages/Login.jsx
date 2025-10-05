import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { login as apiLogin } from '../api/mockApi'
import { setAuth } from '../auth/auth'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required')
})

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: zodResolver(schema) })
  const navigate = useNavigate()

  async function onSubmit(data) {
    try {
      const res = await apiLogin(data.email, data.password)
      setAuth(res.token, res.role)
      navigate('/dashboard')
    } catch (err) {
      alert(err.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded shadow">
        <h2 className="text-2xl mb-4">Sign in</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm">Email</label>
            <input
              type="email"
              {...register('email')}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            <p className="text-red-600 text-sm">{errors.email?.message}</p>
          </div>

          <div>
            <label className="block text-sm">Password</label>
            <input
              type="password"
              {...register('password')}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            <p className="text-red-600 text-sm">{errors.password?.message}</p>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          <div className="text-sm text-gray-600">
            Try these demo accounts:
            <ul className="list-disc ml-6">
              <li>super@test.com / password (super-admin)</li>
              <li>admin@test.com / password (admin)</li>
              <li>emp@test.com / password (employee)</li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  )
}
