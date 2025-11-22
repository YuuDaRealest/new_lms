'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import Link from 'next/link'
import { API_ENDPOINTS } from '../config/api'

interface Course {
  id: number
  title: string
  description: string
  code: string
  duration?: number
  status?: string
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/')
      return
    }

    // Fetch courses from NestJS backend
    axios.get(API_ENDPOINTS.COURSES, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(response => {
      // NestJS returns { data: [...] }
      const coursesData = response.data.data || response.data || []
      setCourses(coursesData)
      setLoading(false)
    })
    .catch(error => {
      console.error('Error fetching courses:', error)
      setLoading(false)
    })
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading courses...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-indigo-600">
                Enterprise LMS
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-sm text-gray-700 hover:text-indigo-600">
                Dashboard
              </Link>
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
          <h1 className="text-3xl font-bold mb-6">Danh sách khóa học</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Code: {course.code}</span>
                  {course.duration && (
                    <span className="text-sm text-gray-500">{course.duration} phút</span>
                  )}
                </div>
                <Link
                  href={`/courses/${course.id}`}
                  className="mt-4 block w-full text-center bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                >
                  Xem chi tiết
                </Link>
              </div>
            ))}
          </div>

          {courses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">Chưa có khóa học nào</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

