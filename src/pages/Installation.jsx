import { useEffect, useMemo, useState } from 'react'
import { DownloadCloud, ShieldCheck, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import appsData from '../data/appsData'

const STORAGE_KEY = 'hero-installations'

const Installation = () => {
  const navigate = useNavigate()
  const [installedIds, setInstalledIds] = useState([])
  const [sortBy, setSortBy] = useState('high-low')

  useEffect(() => {
    const localValue = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    setInstalledIds(localValue)
  }, [])

  const installedApps = useMemo(() => {
    const apps = appsData.filter((app) => installedIds.includes(app.id))
    return [...apps].sort((a, b) =>
      sortBy === 'high-low' ? b.downloads - a.downloads : a.downloads - b.downloads
    )
  }, [installedIds, sortBy])

  const uninstallApp = (id) => {
    const updated = installedIds.filter((appId) => appId !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setInstalledIds(updated)
    toast.success('App removed from installation')
  }

  return (
    <section className="min-h-[calc(100vh-112px)] pt-24 pb-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Your Installed Apps
          </h1>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Explore all trending apps on the market developed by us.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between mb-8">
          <div className="text-slate-900 font-semibold text-lg">
            {installedApps.length} Apps Found
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <label htmlFor="sort-downloads" className="text-sm text-slate-600">
              Sort By Downloads
            </label>
            <select
              id="sort-downloads"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="high-low">High-Low</option>
              <option value="low-high">Low-High</option>
            </select>
          </div>
        </div>

        {installedApps.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 border border-slate-200 text-center shadow-sm">
            <ShieldCheck className="w-14 h-14 text-blue-600 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">No Installed Apps Yet</h2>
            <p className="text-gray-500 mb-6">
              Install apps from the app library to see them here.
            </p>
            <button onClick={() => navigate('/apps')} className="btn-primary">
              Browse Apps
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {installedApps.map((app) => (
              <div key={app.id} className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl bg-white p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-24 h-24 rounded-3xl object-cover"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold text-slate-900 break-words">{app.title}</h2>
                    <p className="text-sm text-slate-500 mt-1 break-words">{app.companyName}</p>
                    <div className="flex flex-wrap gap-3 mt-3 text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1 bg-slate-100 rounded-full px-3 py-1">
                        <DownloadCloud className="w-4 h-4 text-emerald-500" />
                        {Math.round(app.downloads / 1000000)}M
                      </span>
                      <span className="inline-flex items-center gap-1 bg-slate-100 rounded-full px-3 py-1">
                        <Star className="w-4 h-4 text-amber-400" />
                        {app.ratingAvg}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-slate-100 rounded-full px-3 py-1">
                        {app.size} MB
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => uninstallApp(app.id)}
                  className="bg-emerald-500 text-white rounded-3xl px-6 py-3 font-semibold hover:bg-emerald-600 transition"
                >
                  Uninstall
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Installation
