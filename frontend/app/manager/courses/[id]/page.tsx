'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import LessonModal from '../../../components/LessonModal'
import { API_ENDPOINTS } from '../../../config/api'

interface Lesson {
  id: number
  courseId: number
  title: string
  contentType: 'text' | 'video' | 'scorm'
  content?: string
  videoUrl?: string
  scormPackageId?: number
  orderIndex: number
  durationMinutes?: number
}

interface Course {
  id: number
  title: string
  description: string
  code: string
  lessons?: Lesson[]
}

export default function CourseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = parseInt(params.id as string)
  
  const [course, setCourse] = useState<Course | null>(null)
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [loading, setLoading] = useState(true)
  const [showLessonModal, setShowLessonModal] = useState(false)
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null)
  const [deletingLessonId, setDeletingLessonId] = useState<number | null>(null)

  const fetchCourse = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/')
        return
      }

      const response = await axios.get(API_ENDPOINTS.COURSE_DETAIL(courseId), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const courseData = response.data
      setCourse({
        id: courseData.id,
        title: courseData.title,
        description: courseData.description || '',
        code: courseData.code || '',
      })
      setLessons(courseData.lessons || [])
    } catch (error) {
      console.error('Error fetching course:', error)
      alert('Không thể tải thông tin khóa học')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (courseId) {
      fetchCourse()
    }
  }, [courseId, router])

  const handleCreateLesson = () => {
    setEditingLesson(null)
    setShowLessonModal(true)
  }

  const handleEditLesson = (lesson: Lesson) => {
    setEditingLesson(lesson)
    setShowLessonModal(true)
  }

  const handleDeleteLesson = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa bài học này?')) {
      return
    }

    setDeletingLessonId(id)
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      await axios.delete(API_ENDPOINTS.LESSON_DETAIL(id), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      await fetchCourse()
      alert('Xóa bài học thành công!')
    } catch (error: any) {
      alert(error.response?.data?.message || 'Có lỗi xảy ra khi xóa bài học')
      console.error('Error deleting lesson:', error)
    } finally {
      setDeletingLessonId(null)
    }
  }

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case 'text': return 'Văn bản'
      case 'video': return 'Video'
      case 'scorm': return 'SCORM'
      default: return type
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-red-600">Không tìm thấy khóa học</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/manager/courses" className="text-xl font-bold text-indigo-600">
                Enterprise LMS - Manager
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/manager/courses" className="text-sm text-gray-700 hover:text-indigo-600">
                ← Quay lại danh sách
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
          {/* Course Info */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
            <p className="text-gray-600 mb-2">Mã khóa học: <span className="font-semibold">{course.code}</span></p>
            {course.description && (
              <p className="text-gray-700">{course.description}</p>
            )}
          </div>

          {/* Lessons Section */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Danh sách bài học</h2>
              <button
                onClick={handleCreateLesson}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                + Thêm bài học
              </button>
            </div>

            {lessons.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                Chưa có bài học nào. Hãy thêm bài học đầu tiên!
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-sm font-semibold text-gray-500">
                            #{lesson.orderIndex}
                          </span>
                          <h3 className="text-lg font-semibold">{lesson.title}</h3>
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            {getContentTypeLabel(lesson.contentType)}
                          </span>
                        </div>
                        {lesson.contentType === 'text' && lesson.content && (
                          <p className="text-gray-600 text-sm line-clamp-2">{lesson.content}</p>
                        )}
                        {lesson.contentType === 'video' && lesson.videoUrl && (
                          <p className="text-gray-600 text-sm">Video: {lesson.videoUrl}</p>
                        )}
                        {lesson.contentType === 'scorm' && lesson.scormPackageId && (
                          <p className="text-gray-600 text-sm">SCORM Package ID: {lesson.scormPackageId}</p>
                        )}
                        {lesson.durationMinutes && (
                          <p className="text-gray-500 text-sm mt-1">
                            Thời lượng: {lesson.durationMinutes} phút
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => handleEditLesson(lesson)}
                          className="text-blue-600 hover:text-blue-900 text-sm"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDeleteLesson(lesson.id)}
                          disabled={deletingLessonId === lesson.id}
                          className="text-red-600 hover:text-red-900 text-sm disabled:opacity-50"
                        >
                          {deletingLessonId === lesson.id ? 'Đang xóa...' : 'Xóa'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <LessonModal
        lesson={editingLesson || undefined}
        courseId={courseId}
        isOpen={showLessonModal}
        onClose={() => {
          setShowLessonModal(false)
          setEditingLesson(null)
        }}
        onSave={fetchCourse}
      />
    </div>
  )
}

