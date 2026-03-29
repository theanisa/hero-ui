import { useEffect, useState } from 'react'
import { Search, ArrowUpDown, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import appsData from '../data/appsData'
import AppCard from '../components/AppCard'

const sortOptions = [
  { value: 'high-low', label: 'Downloads High-Low' },
  { value: 'low-high', label: 'Downloads Low-High' }
]

const Apps = () => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [searchLoading, setSearchLoading] = useState(false)
  const [filteredApps, setFilteredApps] = useState(appsData)
  const [sortBy, setSortBy] = useState('high-low')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    setSearchLoading(true)
    const timer = setTimeout(() => {
      const matched = appsData.filter((app) =>
        app.title.toLowerCase().includes(query.trim().toLowerCase())
      )
      const sorted = [...matched].sort((a, b) => {
        return sortBy === 'high-low'
          ? b.downloads - a.downloads
          : a.downloads - b.downloads
      })
      setFilteredApps(sorted)
      setSearchLoading(false)
    }, 250)

    return () => clearTimeout(timer)
  }, [query, sortBy])

  return (
    <section className="min-h-[calc(100vh-112px)] pt-24 pb-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Our All Applications
          </h1>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Explore All Apps on the market developed by us. We code for millions.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between mb-10">
          <div className="text-slate-900 font-semibold">
            <span className="text-xl">{filteredApps.length}</span> Apps Found
          </div>

          <div className="w-full lg:max-w-md relative min-w-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Apps"
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 shadow-sm bg-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <label htmlFor="sort" className="text-sm text-slate-600">
              Sort By
            </label>
            <div className="relative w-full sm:w-auto">
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto appearance-none pl-4 pr-10 py-3 rounded-2xl border border-slate-200 bg-white shadow-sm text-slate-700 focus:border-blue-500 focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ArrowUpDown className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        <div className="relative">
          {searchLoading && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 rounded-3xl flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredApps.map((app) => (
              <AppCard key={app.id} app={app} onClick={() => navigate(`/app/${app.id}`)} />
            ))}
          </div>

          {!searchLoading && filteredApps.length === 0 && (
            <div className="mt-12 rounded-3xl bg-white border border-slate-200 p-10 text-center text-slate-600 shadow-sm">
              <h2 className="text-2xl font-semibold mb-3">No App Found</h2>
              <p>We couldn&apos;t find any application matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Apps
