import { Artist } from "@/data/mockArtists";
import { ArtistCard } from "./ArtistCard";
import { Music } from "lucide-react";

interface ArtistGridProps {
  artists: Artist[];
}

export function ArtistGrid({ artists }: ArtistGridProps) {
  if (artists.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <Music className="h-10 w-10 text-slate-300" />
        </div>
        <h3 className="font-outfit font-bold text-2xl text-slate-900 mb-2">No artists found</h3>
        <p className="text-slate-500 max-w-md">
          We couldn't find any artists matching your current filters. Try adjusting your search, category, or location.
        </p>
      </div>
    );
  }

  return (
    <div id="featured-artists" className="container mx-auto px-4 md:px-6 py-16 scroll-mt-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-outfit font-bold text-3xl text-slate-900 mb-2">Featured Artists</h2>
          <p className="text-slate-600">Discover top talent ready to make your event unforgettable.</p>
        </div>
        <div className="text-sm font-medium text-slate-500 hidden md:block">
          Showing {artists.length} artist{artists.length !== 1 ? 's' : ''}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </div>
  );
}
