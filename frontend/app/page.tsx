'use client'

import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      // Try NestJS backend first (port 3002), fallback to Java service (port 8081)
      let response;
      try {
        response = await axios.post('http://localhost:3002/api/auth/login', {
          username,
          password,
        });
      } catch (err) {
        // Fallback to Java service if NestJS backend is not available
        response = await axios.post('http://localhost:8081/api/auth/login', {
          username,
          password,
        });
      }

      console.log('Login response:', response.data) // Debug log

      // NestJS backend returns { access_token, user }
      // Java service returns { accessToken, user, success }
      const token = response.data.access_token || response.data.accessToken
      const user = response.data.user
      
      if (token) {
        localStorage.setItem('token', token)
        if (user) {
          localStorage.setItem('user', JSON.stringify(user))
        }
        router.push('/dashboard')
      } else {
        const errorMsg = response.data.message || 'Login failed'
        console.error('Login failed:', errorMsg, response.data)
        setError(errorMsg)
      }
    } catch (err: any) {
      console.error('Login error:', err)
      console.error('Error response:', err.response?.data)
      const errorMsg = err.response?.data?.message || err.message || 'Login failed'
      setError(errorMsg)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Enterprise LMS
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign in
            </button>
          </div>

          <div className="text-sm text-gray-600">
            <p>Demo accounts:</p>
            <ul className="list-disc list-inside mt-2">
              <li>dev1 / password123</li>
              <li>qe1 / password123</li>
              <li>pm1 / password123</li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  )
}

