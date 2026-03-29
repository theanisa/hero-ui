import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Download, ArrowLeft, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import appsData from '../data/appsData'

const STORAGE_KEY = 'hero-installations'

const AppDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const app = useMemo(
    () => appsData.find((item) => item.id === Number(id)),
    [id]
  )
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    const installedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (app) {
      setInstalled(installedIds.includes(app.id))
    }
  }, [app])

  const handleInstall = () => {
    if (!app) return
    const installedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!installedIds.includes(app.id)) {
      const updated = [...installedIds, app.id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      setInstalled(true)
      toast.success(`${app.title} installed successfully`)
    }
  }

  if (!app) {
    return (
      <section className="min-h-[calc(100vh-112px)] flex items-center justify-center bg-slate-50 px-4 py-20">
        <div className="max-w-3xl text-center bg-white rounded-3xl p-16 shadow-xl border border-slate-200">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">App Not Found</h1>
          <p className="text-gray-500 mb-8">
            The app you are looking for does not exist or may have been removed.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-[calc(100vh-112px)] bg-slate-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-600 mb-8">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>

        <div className="bg-white rounded-[32px] shadow-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 p-10">
            <div className="flex flex-col justify-center items-center">
              <img
                src={app.image}
                alt={app.title}
                className="w-full max-w-md rounded-3xl shadow-2xl object-cover"
              />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold mb-2">
                  Featured App
                </p>
                <h1 className="text-4xl font-bold text-slate-900 mb-4">
                  {app.title}
                </h1>
                <p className="text-gray-500 leading-relaxed">
                  {app.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="text-3xl font-semibold flex items-center gap-2 text-slate-900">
                    {app.ratingAvg}
                    <Star className="w-5 h-5 text-amber-400" />
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">Downloads</p>
                  <p className="text-3xl font-semibold text-slate-900">{app.downloads.toLocaleString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">Reviews</p>
                  <p className="text-3xl font-semibold text-slate-900">{app.reviews.toLocaleString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 border border-slate-200">
                  <p className="text-sm text-slate-500">Size</p>
                  <p className="text-3xl font-semibold text-slate-900">{app.size} MB</p>
                </div>
              </div>

              <button
                onClick={handleInstall}
                disabled={installed}
                className={`w-full inline-flex items-center justify-center gap-3 py-4 rounded-3xl text-lg font-semibold transition ${installed ? 'bg-slate-300 text-slate-700 cursor-not-allowed' : 'btn-primary'}`}
              >
                <Download className="w-5 h-5" />
                {installed ? 'Installed' : 'Install'}
              </button>
            </div>
          </div>

          <div className="p-10 border-t border-slate-200 bg-slate-50 rounded-b-[32px]">
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Review Breakdown</h2>
              <p className="text-gray-500 max-w-2xl">
                Explore how users rated this app across each review tier.
              </p>
            </div>

            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={app.ratings} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => value.toLocaleString()} />
                  <Bar dataKey="count" fill="#4f46e5" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-3xl bg-white p-8 border border-slate-200">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">App Description</h3>
                <p className="text-gray-600 leading-relaxed break-words whitespace-pre-line">
                  {app.description}
                </p>
              </div>

              <div className="rounded-3xl bg-white p-8 border border-slate-200">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">About this App</h3>
                <ul className="space-y-3 text-gray-600">
                  <li><span className="font-semibold text-slate-900">Company:</span> {app.companyName}</li>
                  <li><span className="font-semibold text-slate-900">Average Rating:</span> {app.ratingAvg} / 5</li>
                  <li><span className="font-semibold text-slate-900">Downloads:</span> {app.downloads.toLocaleString()}</li>
                  <li><span className="font-semibold text-slate-900">Reviews:</span> {app.reviews.toLocaleString()}</li>
                  <li><span className="font-semibold text-slate-900">App Size:</span> {app.size} MB</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppDetails
