'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import CourseModal from '../../components/CourseModal'
import { API_ENDPOINTS } from '../../config/api'

interface Course {
  id: number
  title: string
  description: string
  code: string
  enrolledCount?: number
  status?: string
  isActive?: boolean
}

export default function ManagerCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [deletingCourseId, setDeletingCourseId] = useState<number | null>(null)
  const router = useRouter()

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      // Fetch from NestJS backend
      const response = await axios.get(API_ENDPOINTS.COURSES, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      const coursesData = response.data.data || []
      const transformedCourses = coursesData.map((course: any) => ({
        id: course.id,
        title: course.title,
        description: course.description || '',
        code: course.code || '',
        enrolledCount: course.enrollments?.length || 0,
        status: course.isActive ? 'active' : 'inactive',
        isActive: course.isActive
      }))
      setCourses(transformedCourses)
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [router])

  const handleCreate = () => {
    setEditingCourse(null)
    setShowModal(true)
  }

  const handleEdit = (course: Course) => {
    setEditingCourse(course)
    setShowModal(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa khóa học này?')) {
      return
    }

    setDeletingCourseId(id)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      await axios.delete(API_ENDPOINTS.COURSE_DETAIL(id), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      await fetchCourses()
      alert('Xóa khóa học thành công!')
    } catch (error: any) {
      alert(error.response?.data?.message || 'Có lỗi xảy ra khi xóa khóa học')
      console.error('Error deleting course:', error)
    } finally {
      setDeletingCourseId(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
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
                Enterprise LMS - Manager
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/manager/learners" className="text-sm text-gray-700 hover:text-indigo-600">
                Học viên
              </Link>
              <button
                onClick={() => {
                  localStorage.removeItem('token')
                  router.push('/')
                }}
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
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Quản lý khóa học</h1>
            <button 
              onClick={handleCreate}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              + Tạo khóa học mới
            </button>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Mã khóa học
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Tên khóa học
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Số học viên
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {courses.map((course) => (
                  <tr key={course.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {course.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {course.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {course.enrolledCount || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {course.status || 'active'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <Link
                          href={`/manager/courses/${course.id}`}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Chi tiết
                        </Link>
                        <button
                          onClick={() => handleEdit(course)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(course.id)}
                          disabled={deletingCourseId === course.id}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        >
                          {deletingCourseId === course.id ? 'Đang xóa...' : 'Xóa'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CourseModal
        course={editingCourse}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingCourse(null)
        }}
        onSave={fetchCourses}
      />
    </div>
  )
}

