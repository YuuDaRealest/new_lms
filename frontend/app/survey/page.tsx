'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface SurveyQuestion {
  id: number
  question: string
  type: 'text' | 'rating' | 'choice'
  options?: string[]
}

export default function SurveyPage() {
  const [questions, setQuestions] = useState<SurveyQuestion[]>([])
  const [answers, setAnswers] = useState<{ [key: number]: any }>({})
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/')
      return
    }

    // TODO: Load survey questions from API
    // Mock data
    setQuestions([
      {
        id: 1,
        question: 'Bạn đánh giá khóa học này như thế nào?',
        type: 'rating'
      },
      {
        id: 2,
        question: 'Nội dung khóa học có hữu ích không?',
        type: 'choice',
        options: ['Rất hữu ích', 'Hữu ích', 'Bình thường', 'Không hữu ích']
      },
      {
        id: 3,
        question: 'Bạn có đề xuất gì để cải thiện khóa học?',
        type: 'text'
      }
    ])
  }, [router])

  const handleAnswer = (questionId: number, answer: any) => {
    setAnswers({ ...answers, [questionId]: answer })
  }

  const handleSubmit = () => {
    // TODO: Submit survey to API
    console.log('Survey answers:', answers)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Cảm ơn bạn đã tham gia khảo sát!</h2>
          <Link
            href="/dashboard"
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 inline-block"
          >
            Quay lại Dashboard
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
            <div className="flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-indigo-600">
                Enterprise LMS
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold mb-6">Khảo sát</h1>
          <p className="text-gray-600 mb-8">
            Vui lòng dành vài phút để chia sẻ ý kiến của bạn về khóa học.
          </p>

          <div className="space-y-8">
            {questions.map((q) => (
              <div key={q.id} className="border-b pb-6">
                <h3 className="text-lg font-semibold mb-4">{q.question}</h3>
                
                {q.type === 'rating' && (
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => handleAnswer(q.id, rating)}
                        className={`w-12 h-12 rounded ${
                          answers[q.id] === rating
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-200 hover:bg-gray-300'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                )}

                {q.type === 'choice' && q.options && (
                  <div className="space-y-2">
                    {q.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(q.id, option)}
                        className={`w-full text-left p-3 border-2 rounded ${
                          answers[q.id] === option
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-indigo-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {q.type === 'text' && (
                  <textarea
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                    value={answers[q.id] || ''}
                    className="w-full p-3 border-2 border-gray-200 rounded"
                    rows={4}
                    placeholder="Nhập câu trả lời của bạn..."
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
            >
              Gửi khảo sát
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

