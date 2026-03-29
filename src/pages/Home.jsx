import { useNavigate } from 'react-router-dom'
import { Star, DownloadCloud, Users, TrendingUp, Apple, Smartphone, CheckCircle2, Power, Clock, Layers } from 'lucide-react'
import AppCard from '../components/AppCard'
import appsData from '../data/appsData'
import heroImg from '../../assets/hero.png'

const Home = () => {
  const navigate = useNavigate()
  const topApps = appsData.slice(0, 8)

  return (
    <>
      <section className="bg-white pt-24 pb-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm uppercase tracking-[0.5em] text-purple-600 font-semibold mb-6">
            HERO.IO
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
            We Build <span className="text-purple-600">Productive</span> Apps
          </h1>
          <p className="text-gray-500 text-base sm:text-lg md:text-xl mt-6 leading-relaxed max-w-3xl mx-auto">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. Our goal is to turn your ideas into digital experiences that truly make an impact.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.open('https://play.google.com', '_blank')}
              className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 px-6 py-3 bg-white text-slate-800 shadow-sm hover:shadow-md transition"
            >
              <Smartphone className="w-5 h-5 text-emerald-500" />
              Google Play
            </button>
            <button
              onClick={() => window.open('https://www.apple.com/app-store/', '_blank')}
              className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 px-6 py-3 bg-white text-slate-800 shadow-sm hover:shadow-md transition"
            >
              <Apple className="w-5 h-5 text-slate-900" />
              App Store
            </button>
          </div>
        </div>
      </section>

      <section className="relative bg-slate-50 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative py-20 flex justify-center">
            <div className="relative w-full max-w-4xl">
              <div className="absolute left-0 top-10 hidden sm:flex items-center justify-center w-20 h-20 rounded-full bg-purple-100 shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-purple-600" />
              </div>
              <div className="absolute right-0 top-16 hidden sm:flex items-center justify-center w-20 h-20 rounded-full bg-sky-100 shadow-lg">
                <Power className="w-8 h-8 text-sky-600" />
              </div>
              <div className="absolute left-12 bottom-12 hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 shadow-lg">
                <Clock className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="absolute right-12 bottom-10 hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-violet-100 shadow-lg">
                <Layers className="w-8 h-8 text-violet-600" />
              </div>

              <div className="rounded-[40px] overflow-hidden shadow-[0_40px_120px_rgba(59,130,246,0.16)]">
                <img src={heroImg} alt="Hero app preview" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-violet-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.4em] text-blue-200 mb-4">Trusted By Millions, Built For You</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[32px] bg-white/10 p-8 shadow-2xl border border-white/20">
              <div className="flex items-center gap-4 mb-5">
                <DownloadCloud className="w-10 h-10 text-white" />
                <div>
                  <h3 className="text-3xl font-semibold">29.6M</h3>
                  <p className="text-sm text-blue-100">Total Downloads</p>
                </div>
              </div>
              <p className="text-blue-100/90">21% more than last month</p>
            </div>

            <div className="rounded-[32px] bg-white/10 p-8 shadow-2xl border border-white/20">
              <div className="flex items-center gap-4 mb-5">
                <Users className="w-10 h-10 text-white" />
                <div>
                  <h3 className="text-3xl font-semibold">906K</h3>
                  <p className="text-sm text-blue-100">Total Reviews</p>
                </div>
              </div>
              <p className="text-blue-100/90">46% more than last month</p>
            </div>

            <div className="rounded-[32px] bg-white/10 p-8 shadow-2xl border border-white/20">
              <div className="flex items-center gap-4 mb-5">
                <Star className="w-10 h-10 text-white" />
                <div>
                  <h3 className="text-3xl font-semibold">132+</h3>
                  <p className="text-sm text-blue-100">Active Apps</p>
                </div>
              </div>
              <p className="text-blue-100/90">31 more will launch</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900">Trending Apps</h2>
            <p className="text-gray-500 mt-3">Explore all trending apps on the market developed by us.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topApps.map((app) => (
              <AppCard key={app.id} app={app} onClick={() => navigate(`/app/${app.id}`)} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              onClick={() => navigate('/apps')}
              className="btn-primary px-10 py-4"
            >
              Show All
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
