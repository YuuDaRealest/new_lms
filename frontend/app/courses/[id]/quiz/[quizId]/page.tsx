'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import axios from 'axios'
import { API_ENDPOINTS } from '../../../../config/api'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<{ [key: number]: number }>({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const router = useRouter()
  const params = useParams()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/')
      return
    }

    // Load quiz questions from NestJS backend
    axios.get(API_ENDPOINTS.QUIZ_DETAIL(parseInt(params.quizId as string)), {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then((response: { data: any }) => {
      // NestJS returns quiz directly
      const quizData = response.data
      const transformedQuestions = quizData.questions?.map((q: any) => ({
        id: q.id,
        question: q.questionText,
        options: q.options?.map((opt: any) => opt.optionText || opt.text) || [],
        correctAnswer: q.correctAnswerIndex
      })) || []
      setQuestions(transformedQuestions)
    })
    .catch((error: any) => {
      console.error('Error fetching quiz:', error)
    })
  }, [params.id, params.quizId, router])

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setAnswers({ ...answers, [questionId]: answerIndex })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleSubmit()
    }
  }

  const handleSubmit = () => {
    let correct = 0
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correct++
      }
    })
    setScore(correct)
    setShowResult(true)
    // TODO: Submit quiz results to API
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading quiz...</div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isAnswered = answers[question.id] !== undefined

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
          {!showResult ? (
            <>
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    Câu {currentQuestion + 1} / {questions.length}
                  </span>
                  <span className="text-sm text-gray-600">
                    {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-6">{question.question}</h2>

              <div className="space-y-3 mb-6">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(question.id, index)}
                    className={`w-full text-left p-4 border-2 rounded ${
                      answers[question.id] === index
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 disabled:opacity-50"
                >
                  Trước
                </button>
                <button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
                >
                  {currentQuestion === questions.length - 1 ? 'Nộp bài' : 'Tiếp theo'}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Kết quả bài kiểm tra</h2>
              <div className="text-6xl font-bold text-indigo-600 mb-4">
                {score} / {questions.length}
              </div>
              <p className="text-xl mb-6">
                Điểm số: {Math.round((score / questions.length) * 100)}%
              </p>
              <div className="space-y-2 mb-6">
                {questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className={`p-4 rounded ${
                      answers[q.id] === q.correctAnswer
                        ? 'bg-green-100'
                        : 'bg-red-100'
                    }`}
                  >
                    <p className="font-semibold">Câu {idx + 1}: {q.question}</p>
                    <p className="text-sm">
                      Đáp án của bạn: {q.options[answers[q.id] || 0]}
                    </p>
                    {answers[q.id] !== q.correctAnswer && (
                      <p className="text-sm text-green-700">
                        Đáp án đúng: {q.options[q.correctAnswer]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <Link
                href={`/courses/${params.id}`}
                className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 inline-block"
              >
                Quay lại khóa học
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

