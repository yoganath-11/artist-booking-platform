import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-90" />
        {/* Abstract shapes for visual interest */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-secondary-200/50 rounded-full blur-3xl opacity-50 mix-blend-multiply" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200 shadow-sm text-sm font-medium text-slate-600 mb-4 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary-500"></span>
            Over 5,000 artists available
          </div>
          
          <h1 className="font-outfit text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
            Book <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">Extraordinary</span><br />
            Artists for Your Events
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Find musicians, DJs, dancers, magicians and more. Create unforgettable moments with top-tier talent tailored to your budget.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#featured-artists" className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium text-lg transition-all shadow-lg shadow-primary-500/30 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
              Explore Artists
              <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#featured-artists" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-full font-medium text-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
              View Showcase
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
