'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    
    if (!token || !userStr) {
      router.push('/')
      return
    }

    try {
      const userData = JSON.parse(userStr)
      setUser(userData)
      setLoading(false)
    } catch (error) {
      router.push('/')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">No user data available</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold">Enterprise LMS</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {user.firstName} {user.lastName} ({user.username})
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Welcome back, {user.firstName}!</h2>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Username</p>
                  <p className="text-lg font-semibold">{user.username}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="text-lg font-semibold">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="text-lg font-semibold">
                    {user.departmentName || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/courses"
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-center"
              >
                <h4 className="font-semibold text-lg mb-2">📚 Khóa học</h4>
                <p className="text-sm text-gray-600">Xem danh sách khóa học</p>
              </Link>
              <Link
                href="/survey"
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-center"
              >
                <h4 className="font-semibold text-lg mb-2">📝 Khảo sát</h4>
                <p className="text-sm text-gray-600">Tham gia khảo sát</p>
              </Link>
              <Link
                href="/manager/courses"
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-center"
              >
                <h4 className="font-semibold text-lg mb-2">⚙️ Quản lý</h4>
                <p className="text-sm text-gray-600">Quản lý khóa học và học viên</p>
              </Link>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">User Information</h3>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="space-y-2">
                <p><span className="font-semibold">ID:</span> {user.id}</p>
                <p><span className="font-semibold">Full Name:</span> {user.firstName} {user.lastName}</p>
                <p><span className="font-semibold">Email:</span> {user.email}</p>
                <p><span className="font-semibold">Auth Method:</span> {user.authMethod || 'MANUAL'}</p>
                <p><span className="font-semibold">Roles:</span> {user.roles?.length > 0 ? user.roles.join(', ') : 'No roles assigned'}</p>
                <p><span className="font-semibold">Status:</span> {user.isActive ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">My Courses</h3>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 mb-4">No courses enrolled yet. Courses will appear here once you enroll.</p>
              <Link
                href="/courses"
                className="text-indigo-600 hover:text-indigo-800"
              >
                Browse available courses →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

