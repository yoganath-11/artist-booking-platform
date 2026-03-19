import Image from "next/image";
import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import type { Artist } from "@/data/mockArtists";

interface ArtistCardProps {
  artist: Artist;
}

export function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="relative h-64 w-full overflow-hidden">
        {/* Fallback pattern for Image. Since we use literal URLs, we'll just render img. In a real Next.js app, we'd add domains to Next Config for Image */}
        <img 
          src={artist.image} 
          alt={artist.name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm shadow-sm text-xs font-semibold rounded-full text-primary-700 uppercase tracking-wide">
            {artist.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm text-white text-sm font-medium rounded-full flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            {artist.rating} <span className="text-slate-300 text-xs">({artist.reviewCount})</span>
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-outfit font-bold text-xl text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">
              {artist.name}
            </h3>
            <div className="flex flex-row items-center gap-1.5 text-slate-500 text-sm">
              <MapPin className="h-3.5 w-3.5" />
              <span>{artist.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-0.5">Starting at</div>
            <div className="font-outfit font-bold text-lg text-slate-900">₹{artist.price}</div>
          </div>
        </div>
        
        <p className="text-slate-600 text-sm flex-1 mt-4 line-clamp-2">
          {artist.bio}
        </p>
        
        <div className="mt-6 flex items-center gap-3">
          <Link href={`/artist/${artist.id}`} className="flex-1">
            <button className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-medium text-sm rounded-xl transition-colors">
              View Profile
            </button>
          </Link>
          <Link href={`/artist/${artist.id}`} className="flex-1">
            <button className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium text-sm rounded-xl transition-colors shadow-sm hover:shadow-md">
              Book Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
