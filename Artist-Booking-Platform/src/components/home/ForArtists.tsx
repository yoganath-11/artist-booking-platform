import { Sparkles, ArrowRight } from "lucide-react";

export function ForArtists() {
  return (
    <section id="for-artists" className="py-20 bg-slate-900 border-b border-slate-800 scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-800/50 rounded-3xl p-8 md:p-12 lg:p-16 border border-slate-700/50 relative overflow-hidden backdrop-blur-sm">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-72 h-72 bg-secondary-600/20 rounded-full blur-3xl opacity-50" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-full text-slate-300 text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4 text-primary-400" />
                Join the Network
              </div>
              <h2 className="font-outfit font-bold text-3xl md:text-5xl text-white mb-6 leading-tight">
                Are you an artist?<br/>Get booked more often.
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
                Create a stunning profile, manage your calendar, and securely receive payments from clients globally. We handle the heavy lifting so you can focus on performing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium transition-colors shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2">
                  Create Artist Profile
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="px-8 py-4 bg-transparent hover:bg-slate-800 text-white border border-slate-600 rounded-full font-medium transition-colors flex items-center justify-center">
                  Learn about Fees
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block">
              {/* Abstract decorative cards overlapping */}
              <div className="relative h-[400px] w-full flex items-center justify-center">
                <div className="absolute top-10 right-10 w-64 h-80 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl rotate-6 transform transition-transform hover:rotate-12 duration-500 z-10 overflow-hidden">
                  <div className="w-full h-32 bg-slate-700/50" />
                  <div className="p-6">
                    <div className="w-2/3 h-6 bg-slate-600 rounded mb-4" />
                    <div className="w-1/2 h-4 bg-slate-700 rounded mb-2" />
                    <div className="w-3/4 h-4 bg-slate-700 rounded" />
                  </div>
                </div>
                <div className="absolute top-20 left-10 w-64 h-80 bg-white/5 backdrop-blur-md border border-slate-700/50 rounded-2xl shadow-2xl -rotate-6 transform transition-transform hover:-rotate-12 duration-500 z-20 overflow-hidden">
                  <div className="w-full h-full flex flex-col justify-center items-center text-center p-8">
                    <div className="w-16 h-16 bg-primary-500/20 text-primary-400 rounded-full flex items-center justify-center mb-6 border border-primary-500/30">
                      <Sparkles className="h-8 w-8" />
                    </div>
                    <div className="text-lg font-outfit font-bold text-white mb-2">Grow Your Brand</div>
                    <div className="text-sm text-slate-400">Reach thousands of event planners daily.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
