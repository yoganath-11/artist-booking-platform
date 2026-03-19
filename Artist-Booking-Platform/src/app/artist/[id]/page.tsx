import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { mockArtists } from "@/data/mockArtists";
import { MapPin, Star, Calendar, Music2, Share2, Heart, ArrowLeft, CheckCircle2 } from "lucide-react";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ArtistProfile({ params }: Props) {
  const { id } = await params;
  const artist = mockArtists.find((a) => a.id === id);

  if (!artist) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 min-h-screen pb-24">
        {/* Navigation & Actions */}
        <div className="container mx-auto px-4 py-4 md:py-6 flex justify-between items-center relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium text-sm bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md">
            <ArrowLeft className="h-4 w-4" /> Back to artists
          </Link>
          <div className="flex gap-3">
            <button className="p-2.5 bg-white shadow-sm border border-slate-200 rounded-full text-slate-600 hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 transition-colors active:scale-95">
              <Share2 className="h-4 w-4" />
            </button>
            <button className="p-2.5 bg-white shadow-sm border border-slate-200 rounded-full text-slate-600 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors active:scale-95">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
            {/* Banner Image */}
            <div className="relative h-[30vh] md:h-[45vh] w-full">
              <img 
                src={artist.image} 
                alt={`${artist.name} banner`} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 bg-white/20 backdrop-blur-md border border-white/30 shadow-sm text-xs font-semibold rounded-full uppercase tracking-wide">
                    <Music2 className="h-3.5 w-3.5" />
                    {artist.category}
                  </span>
                  <h1 className="font-outfit font-bold text-4xl md:text-5xl lg:text-6xl mb-3">{artist.name}</h1>
                  <div className="flex flex-wrap items-center gap-5 text-sm md:text-base font-medium text-slate-200">
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-white" /> {artist.location}</span>
                    <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {artist.rating} ({artist.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {/* Main Content */}
              <div className="lg:col-span-2 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-slate-100">
                <section className="mb-12">
                  <h2 className="font-outfit font-bold text-2xl text-slate-900 mb-4">About the Artist</h2>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line text-lg">
                    {artist.bio}
                  </p>
                </section>

                <section className="mb-12">
                  <h2 className="font-outfit font-bold text-2xl text-slate-900 mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {artist.gallery.map((img, idx) => (
                      <div key={idx} className={`relative rounded-2xl overflow-hidden bg-slate-100 ${idx === 0 ? 'col-span-2 aspect-video' : 'aspect-square'}`}>
                        <img 
                          src={img} 
                          alt={`Gallery image ${idx + 1}`} 
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-outfit font-bold text-2xl text-slate-900 flex items-center gap-2">
                      <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      {artist.rating} Rating
                    </h2>
                    <span className="text-slate-500 font-medium">{artist.reviewCount} Reviews</span>
                  </div>

                  <div className="space-y-6">
                    {artist.reviews.map((review) => (
                      <div key={review.id} className="pb-6 border-b border-slate-100 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-semibold text-slate-900 block">{review.userName}</span>
                            <span className="text-slate-400 text-sm whitespace-nowrap">{new Date(review.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex text-yellow-400 gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < Math.floor(review.rating) ? 'fill-yellow-400' : 'fill-slate-100 text-slate-200'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm mt-2">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar Booking CTA */}
              <div className="p-6 md:p-10 bg-slate-50/50">
                <div className="sticky top-24">
                  <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100">
                    <div className="flex justify-between items-end mb-6 pb-6 border-b border-slate-100">
                      <div>
                        <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Starting at</div>
                        <div className="font-outfit font-bold text-4xl text-slate-900">₹{artist.price}</div>
                      </div>
                      <div className="text-slate-500 text-sm text-right">
                        per event<br/>(up to 4 hours)
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div className="text-sm text-slate-600">Travel & setup equipment included</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div className="text-sm text-slate-600">Customizable setlist available</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div className="text-sm text-slate-600">Free cancellation up to 7 days before event</div>
                      </div>
                    </div>
                    
                    <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 rounded-xl transition-all shadow-[0_8px_30px_rgb(37,99,235,0.2)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.4)] hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 text-lg">
                      <Calendar className="h-5 w-5" />
                      Request Booking
                    </button>
                    
                    <p className="text-center text-xs text-slate-400 mt-4">
                      You won't be charged yet
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
