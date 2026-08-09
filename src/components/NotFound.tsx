import { Link } from 'react-router-dom'
import { AlertCircle, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 dot-grid">
      <div className="max-w-md w-full neo-card rounded-2xl overflow-hidden text-center" style={{ boxShadow: '8px 8px 0px 0px #000', transform: 'rotate(-1deg)' }}>
        <div className="bg-coral px-6 py-4 border-b-3 border-black flex justify-center">
          <AlertCircle size={32} className="text-black" />
        </div>
        <div className="p-8 bg-white">
          <h1 className="text-6xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>404</h1>
          <h2 className="text-xl font-bold mb-4">Page Not Found</h2>
          <p className="text-sm text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved. Maybe the potato rolled away?
          </p>
          <Link
            to="/"
            className="neo-btn inline-flex items-center gap-2 px-6 py-3 text-sm bg-potato-gold text-black rounded-xl no-underline"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
