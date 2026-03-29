import { DownloadCloud } from 'lucide-react'

const Loading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex flex-col items-center justify-center p-8">
      <div className="loading-spinner mb-8"></div>
      <div className="text-center max-w-md">
        <DownloadCloud className="w-20 h-20 text-primary-500 mx-auto mb-6 animate-bounce" />
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
          Loading Hero IO
        </h2>
        <p className="text-xl text-gray-600 mb-8">Preparing your app store experience...</p>
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
          <div className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </div>
  )
}

export default Loading
