import Link from "next/link";
import { Sparkles, Twitter, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-primary-600" />
              <span className="font-outfit font-bold text-xl tracking-tight text-slate-900">
                Aura
              </span>
            </Link>
            <p className="text-slate-500 text-sm mb-6">
              Book extraordinary artists, musicians, and performers for your next unforgettable event.
            </p>
            <div className="flex gap-4">
              <Link href="/" className="text-slate-400 hover:text-primary-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="/" className="text-slate-400 hover:text-primary-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="/" className="text-slate-400 hover:text-primary-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-primary-600 transition-colors">DJs</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Musicians</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Magicians</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Dancers</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-primary-600 transition-colors">About Us</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Careers</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Press</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Help Center</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Safety Information</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Cancellation Options</Link></li>
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Trust & Safety</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Aura Booking. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-slate-900 transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-slate-900 transition-colors">Terms</Link>
            <Link href="/" className="hover:text-slate-900 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
