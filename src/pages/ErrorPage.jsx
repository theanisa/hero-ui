import { useNavigate } from 'react-router-dom'
import errorImage from '../../assets/error-404.png'

const ErrorPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-[calc(100vh-112px)] flex items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-4xl w-full bg-white rounded-[32px] border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-10 text-center">
          <img src={errorImage} alt="Page Not Found" className="mx-auto mb-10 max-w-sm" />
          <h1 className="text-4xl font-bold text-slate-900 mb-4">404 - Page Not Found</h1>
          <p className="text-gray-500 mb-8">
            The page you are trying to visit does not exist or has been moved.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage
