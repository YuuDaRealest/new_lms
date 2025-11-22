'use client'

import { useEffect, useRef, useState } from 'react'

interface ScormPlayerProps {
  launchUrl: string
  apiUrl: string
  userId: number
  courseId: number
  scormPackageId: number
  onComplete?: () => void
}

export default function ScormPlayer({
  launchUrl,
  apiUrl,
  userId,
  courseId,
  scormPackageId,
  onComplete
}: ScormPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Inject SCORM API wrapper into iframe
    const iframe = iframeRef.current
    if (!iframe) return

    const handleLoad = () => {
      setIsLoading(false)
      // SCORM API sẽ được inject vào iframe content
      // SCORM content sẽ tự động gọi API để lưu progress
    }

    iframe.addEventListener('load', handleLoad)
    return () => iframe.removeEventListener('load', handleLoad)
  }, [])

  return (
    <div className="w-full h-screen">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-xl">Loading SCORM content...</div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={launchUrl}
        className="w-full h-full border-0"
        title="SCORM Content"
        allow="fullscreen"
      />
    </div>
  )
}

