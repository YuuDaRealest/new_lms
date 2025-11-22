'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import ScormPlayer from '@/app/components/ScormPlayer'
import { API_ENDPOINTS } from '../../../../config/api'

// Helper function to convert YouTube URL to embed URL
const getYouTubeEmbedUrl = (url: string): string => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  const videoId = (match && match[2].length === 11) ? match[2] : null
  return videoId ? `https://www.youtube.com/embed/${videoId}` : url
}

export default function LearnPage() {
  const [content, setContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [isScorm, setIsScorm] = useState(false)
  const [scormLaunch, setScormLaunch] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string
  const lessonId = params.lessonId as string
  const hasFetched = useRef(false) // Prevent multiple fetches

  useEffect(() => {
    // Prevent multiple fetches
    if (hasFetched.current || !courseId || !lessonId) return
    hasFetched.current = true

    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    if (!token) {
      router.push('/')
      return
    }

    const user = userStr ? JSON.parse(userStr) : null
    setLoading(true)
    setError(null)

    // Fetch lesson from NestJS backend
    axios.get(API_ENDPOINTS.LESSON_DETAIL(parseInt(lessonId)), {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(lessonResponse => {
      const lesson = lessonResponse.data
      
      if (!lesson) {
        setError('Bài học không tồn tại')
        setLoading(false)
        return
      }

      // Check if it's SCORM
      if (lesson.contentType === 'scorm' && lesson.scormPackageId) {
        setIsScorm(true)
        // Load SCORM launch URL
        axios.get(API_ENDPOINTS.SCORM_LAUNCH(lesson.scormPackageId), {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(launchResponse => {
          setScormLaunch({
            ...launchResponse.data,
            scormPackageId: lesson.scormPackageId
          })
          setLoading(false)
        })
        .catch(error => {
          console.error('Error loading SCORM:', error)
          setError('Không thể tải SCORM package')
          setLoading(false)
        })
      } else if (lesson.contentType === 'video' && lesson.videoUrl) {
        // Handle video content
        setIsScorm(false)
        // Embed YouTube or video URL
        const videoHtml = lesson.videoUrl.includes('youtube.com') || lesson.videoUrl.includes('youtu.be')
          ? `<iframe width="560" height="315" src="${getYouTubeEmbedUrl(lesson.videoUrl)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
          : `<video width="100%" controls><source src="${lesson.videoUrl}" type="video/mp4">Your browser does not support the video tag.</video>`
        setContent(videoHtml)
        setLoading(false)
      } else {
        // Regular text content
        setIsScorm(false)
        setContent(lesson.content || '<p>No content available</p>')
        setLoading(false)
      }
    })
    .catch(error => {
      console.error('Error loading lesson:', error)
      setError(error.response?.data?.message || 'Không thể tải bài học')
      setLoading(false)
    })
  }, [courseId, lessonId]) // Only depend on IDs, not router or user

  const handleComplete = async () => {
    const token = localStorage.getItem('token')
    if (!token) return

    try {
      // Mark lesson as complete
      await axios.post(`${API_ENDPOINTS.LESSON_DETAIL(parseInt(lessonId))}/complete`, {
        courseId: parseInt(courseId),
        timeSpentMinutes: 0
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      alert('Bài học đã hoàn thành!')
      router.push(`/courses/${courseId}`)
    } catch (error) {
      console.error('Error completing lesson:', error)
      alert('Có lỗi xảy ra khi đánh dấu hoàn thành')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading lesson...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600 mb-4">{error}</div>
          <Link href={`/courses/${courseId}`} className="text-indigo-600 hover:text-indigo-800">
            ← Quay lại khóa học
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
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        {isScorm && scormLaunch ? (
          <ScormPlayer
            launchUrl={scormLaunch.launchUrl}
            apiUrl={scormLaunch.apiUrl}
            userId={parseInt(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).id : '1')}
            courseId={parseInt(courseId)}
            scormPackageId={scormLaunch.scormPackageId}
            onComplete={() => router.push(`/courses/${courseId}`)}
          />
        ) : (
          <div className="bg-white rounded-lg shadow p-8">
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: content }}
            />
            
            <div className="mt-8 flex justify-between">
              <Link
                href={`/courses/${courseId}`}
                className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
              >
                Quay lại
              </Link>
              <button
                onClick={handleComplete}
                className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
              >
                Hoàn thành bài học
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

