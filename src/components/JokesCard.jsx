import React from 'react'

const JokesCard = ({jokes, fetchJokes}) => {

  return (
  <div className="relative min-h-screen bg-[#0f172a] flex items-center justify-center px-4 sm:px-6 md:px-8 selection:bg-cyan-500/30 overflow-hidden">
    
    {/* Decorative background glow (responsive sizes) */}
    <div className="absolute top-1/4 left-1/4 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-cyan-500/20 rounded-full blur-[100px] md:blur-[120px] pointer-events-none" />
    <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-purple-500/20 rounded-full blur-[100px] md:blur-[120px] pointer-events-none" />

    <div className="relative bg-white/3 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 w-full max-w-md sm:max-w-lg md:max-w-xl overflow-hidden">
      
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />

      {/* Header */}
      <header className="mb-6 sm:mb-7 md:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-2 sm:mb-3">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Joke
          </span>{" "}
          Engine
        </h1>
        <p className="text-sm sm:text-base text-slate-400 font-medium">
          Instant dopamine delivery guaranteed.
        </p>
      </header>

      {/* Joke Card */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

        <div className="relative bg-slate-900/50 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center border border-white/5">
          
          <span className="absolute top-3 left-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Joke Entry #{jokes.id || "000"}
          </span>

          <p className="text-slate-200 text-base sm:text-lg md:text-xl font-medium text-center italic my-4 sm:my-5 leading-relaxed">
            "{jokes.content || "Ready for a laugh?"}"
          </p>
        </div>
      </div>

      {/* Button */}
      <div className="mt-6 sm:mt-7 md:mt-8">
        <button
          onClick={fetchJokes}
          className="group relative w-full inline-flex items-center justify-center px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 font-bold text-sm sm:text-base text-white transition-all duration-200 bg-slate-900 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
        >
          <div className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg sm:rounded-xl blur-md transition-all duration-300" />
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg sm:rounded-xl" />
          <span className="relative">Get New Joke</span>
        </button>
      </div>

    </div>
  </div>
)
}

export default JokesCard