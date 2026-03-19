"use client";
import Link from "next/link";
import { Sparkles, Menu } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Sparkles className="h-6 w-6 text-primary-600" />
          <span className="font-outfit font-bold text-xl tracking-tight text-slate-900">
            Aura
          </span>
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center font-medium text-sm text-slate-600">
          <a href="#featured-artists" className="hover:text-primary-600 transition-colors">Find Artists</a>
          <a href="#how-it-works" className="hover:text-primary-600 transition-colors">How it Works</a>
          <a href="#for-artists" className="hover:text-primary-600 transition-colors">For Artists</a>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <button onClick={() => alert('Login not implemented in this demo.')} className="text-sm font-medium hover:text-primary-600 transition-colors">
            Log in
          </button>
          <button onClick={() => alert('Signup not implemented in this demo.')} className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-5 py-2 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95">
            Sign up
          </button>
        </div>
        
        <button className="md:hidden text-slate-600 hover:text-slate-900 transition-colors">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
