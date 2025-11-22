'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import { API_ENDPOINTS } from '../../config/api'

interface Course {
  id: number
  title: string
  description: string
  code: string
  duration?: number
  lessons?: any[]
  quizzes?: any[]
}

export default function CourseDetailPage() {
  const [course, setCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

  useEffect(() => {
    // Prevent multiple fetches
    if (!courseId) return

    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/')
      return
    }

    // Reset states
    setLoading(true)
    setError(null)

    // Fetch course detail from NestJS backend
    axios.get(API_ENDPOINTS.COURSE_DETAIL(parseInt(courseId)), {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(response => {
      // NestJS returns course directly, not wrapped in data
      const courseData = response.data
      
      // Check if course exists
      if (!courseData) {
        setError('Khóa học không tồn tại')
        setLoading(false)
        return
      }

      // Transform lessons and quizzes into unified list
      const items: Array<{ id: number; title: string; type: string; order: number }> = []
      if (courseData.lessons) {
        courseData.lessons.forEach((lesson: any) => {
          items.push({ id: lesson.id, title: lesson.title, type: 'lesson', order: lesson.orderIndex || 0 })
        })
      }
      if (courseData.quizzes) {
        courseData.quizzes.forEach((quiz: any) => {
          items.push({ id: quiz.id, title: quiz.title, type: 'quiz', order: quiz.orderIndex || 0 })
        })
      }
      items.sort((a, b) => (a.order || 0) - (b.order || 0))
      setCourse({ ...courseData, lessons: items })
      setLoading(false)
    })
    .catch(error => {
      console.error('Error fetching course:', error)
      setError(error.response?.data?.message || 'Không thể tải thông tin khóa học')
      setLoading(false)
      // Don't redirect on error, just show error message
    })
  }, [courseId]) // Only depend on courseId, not router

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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600 mb-4">{error}</div>
          <Link href="/courses" className="text-indigo-600 hover:text-indigo-800">
            ← Quay lại danh sách khóa học
          </Link>
        </div>
      </div>
    )
  }

  if (!loading && !course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl mb-4">Khóa học không tồn tại</div>
          <Link href="/courses" className="text-indigo-600 hover:text-indigo-800">
            ← Quay lại danh sách khóa học
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-xl font-bold text-indigo-600">
                Enterprise LMS
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/courses" className="text-sm text-gray-700 hover:text-indigo-600">
                Khóa học
              </Link>
            </div>
            <div className="flex items-center space-x-4">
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

      {course && (
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <div className="flex space-x-4 text-sm text-gray-500">
                <span>Code: {course.code}</span>
                {course.duration && <span>Duration: {course.duration} phút</span>}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Nội dung khóa học</h2>
              <div className="space-y-3">
                {course.lessons && course.lessons.length > 0 ? (
                  course.lessons.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border rounded hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-500 w-8">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className="text-sm text-gray-500">
                        {item.type === 'quiz' ? 'Bài kiểm tra' : 'Bài học'}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={item.type === 'quiz' 
                      ? `/courses/${course.id}/quiz/${item.id}`
                      : `/courses/${course.id}/learn/${item.id}`}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                  >
                    {item.type === 'quiz' ? 'Làm bài' : 'Học'}
                  </Link>
                </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Chưa có bài học hoặc quiz nào trong khóa học này
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/courses"
                className="text-indigo-600 hover:text-indigo-800"
              >
                ← Quay lại danh sách khóa học
              </Link>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}

