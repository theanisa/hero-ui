import { Star } from 'lucide-react'
import downloadsIcon from '../../assets/icon-downloads.png'

const formatDownloads = (downloads) => {
  if (downloads >= 1_000_000_000) return `${(downloads / 1_000_000_000).toFixed(1)}B`
  if (downloads >= 1_000_000) return `${(downloads / 1_000_000).toFixed(1)}M`
  if (downloads >= 1_000) return `${(downloads / 1_000).toFixed(1)}K`
  return downloads.toLocaleString()
}

const AppCard = ({ app, onClick }) => {
  return (
    <div className="card-hover group min-w-0" onClick={onClick}>
      <div className="overflow-hidden rounded-[28px] bg-slate-100">
        <img
          src={app.image}
          alt={app.title}
          className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900 mb-3 break-words">
          {app.title}
        </h3>
        <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
          <div className="inline-flex items-center gap-2">
            <img src={downloadsIcon} alt="Downloads" className="w-4 h-4" />
            <span>{formatDownloads(app.downloads)}</span>
          </div>
          <div className="inline-flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400" />
            <span>{app.ratingAvg}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppCard
