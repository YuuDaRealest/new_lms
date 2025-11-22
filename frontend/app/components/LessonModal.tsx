'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { API_ENDPOINTS } from '../config/api'

interface Lesson {
  id?: number
  courseId: number
  title: string
  contentType: 'text' | 'video' | 'scorm'
  content?: string
  videoUrl?: string
  scormPackageId?: number
  orderIndex: number
  durationMinutes?: number
}

interface LessonModalProps {
  lesson?: Lesson | null | undefined
  courseId: number
  isOpen: boolean
  onClose: () => void
  onSave: () => void
}

export default function LessonModal({ lesson, courseId, isOpen, onClose, onSave }: LessonModalProps) {
  const [formData, setFormData] = useState<Lesson>({
    courseId,
    title: '',
    contentType: 'text',
    content: '',
    videoUrl: '',
    orderIndex: 0,
    durationMinutes: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadingScorm, setUploadingScorm] = useState(false)

  useEffect(() => {
    if (lesson) {
      setFormData({
        courseId: lesson.courseId,
        title: lesson.title || '',
        contentType: lesson.contentType || 'text',
        content: lesson.content || '',
        videoUrl: lesson.videoUrl || '',
        scormPackageId: lesson.scormPackageId,
        orderIndex: lesson.orderIndex || 0,
        durationMinutes: lesson.durationMinutes || 0,
      })
    } else {
      setFormData({
        courseId,
        title: '',
        contentType: 'text',
        content: '',
        videoUrl: '',
        orderIndex: 0,
        durationMinutes: 0,
      })
    }
    setError(null)
  }, [lesson, courseId, isOpen])

  const handleScormUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingScorm(true)
    setError(null)

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Không có token xác thực')
        return
      }

      const formData = new FormData()
      formData.append('file', file)
      formData.append('courseId', courseId.toString())
      if (lesson?.id) {
        formData.append('lessonId', lesson.id.toString())
      }

      const response = await axios.post(API_ENDPOINTS.SCORM_UPLOAD, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      })

      setFormData(prev => ({
        ...prev,
        scormPackageId: response.data.package.id,
        contentType: 'scorm',
      }))

      alert('Upload SCORM package thành công!')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra khi upload SCORM package')
      console.error('Error uploading SCORM:', err)
    } finally {
      setUploadingScorm(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Không có token xác thực')
        return
      }

      const url = lesson?.id
        ? API_ENDPOINTS.LESSON_DETAIL(lesson.id)
        : API_ENDPOINTS.LESSONS

      const method = lesson?.id ? 'put' : 'post'

      // Prepare data based on content type
      const lessonData: any = {
        courseId: formData.courseId,
        title: formData.title,
        contentType: formData.contentType,
        orderIndex: formData.orderIndex,
        durationMinutes: formData.durationMinutes || 0,
      }

      if (formData.contentType === 'text') {
        lessonData.content = formData.content
      } else if (formData.contentType === 'video') {
        lessonData.videoUrl = formData.videoUrl
      } else if (formData.contentType === 'scorm') {
        lessonData.scormPackageId = formData.scormPackageId
      }

      await axios[method](url, lessonData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      onSave()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra khi lưu bài học')
      console.error('Error saving lesson:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">
              {lesson?.id ? 'Chỉnh sửa bài học' : 'Tạo bài học mới'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tiêu đề bài học *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="VD: Giới thiệu về Java"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loại nội dung *
              </label>
              <select
                value={formData.contentType}
                onChange={(e) => setFormData({ ...formData, contentType: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="text">Văn bản</option>
                <option value="video">Video</option>
                <option value="scorm">SCORM Package</option>
              </select>
            </div>

            {formData.contentType === 'text' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nội dung văn bản
                </label>
                <textarea
                  value={formData.content || ''}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Nhập nội dung bài học..."
                />
              </div>
            )}

            {formData.contentType === 'video' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL Video
                </label>
                <input
                  type="url"
                  value={formData.videoUrl || ''}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="https://youtube.com/watch?v=..."
                />
                <p className="mt-1 text-sm text-gray-500">
                  Hỗ trợ YouTube, Vimeo hoặc URL video trực tiếp
                </p>
              </div>
            )}

            {formData.contentType === 'scorm' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload SCORM Package (ZIP)
                </label>
                <input
                  type="file"
                  accept=".zip"
                  onChange={handleScormUpload}
                  disabled={uploadingScorm}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {uploadingScorm && (
                  <p className="mt-1 text-sm text-blue-600">Đang upload...</p>
                )}
                {formData.scormPackageId && (
                  <p className="mt-1 text-sm text-green-600">
                    ✓ SCORM package đã được upload (ID: {formData.scormPackageId})
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  Upload file ZIP chứa SCORM package (SCORM 1.2 hoặc 2004)
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thứ tự
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.orderIndex}
                  onChange={(e) => setFormData({ ...formData, orderIndex: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thời lượng (phút)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.durationMinutes || 0}
                  onChange={(e) => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                disabled={loading || uploadingScorm}
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                disabled={loading || uploadingScorm || (formData.contentType === 'scorm' && !formData.scormPackageId)}
              >
                {loading ? 'Đang lưu...' : 'Lưu'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

