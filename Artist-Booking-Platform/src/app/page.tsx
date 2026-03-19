"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ForArtists } from "@/components/home/ForArtists";
import { SearchFilter } from "@/components/home/SearchFilter";
import { ArtistGrid } from "@/components/artist/ArtistGrid";
import { mockArtists } from "@/data/mockArtists";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  const filteredArtists = useMemo(() => {
    return mockArtists.filter((artist) => {
      const matchesSearch = artist.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           artist.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = category === "All" || artist.category === category;
      
      const matchesLocation = location === "All" || artist.location === location;
      
      return matchesSearch && matchesCategory && matchesLocation;
    });
  }, [searchTerm, category, location]);

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-0">
        <Hero />
        <HowItWorks />
        <div className="bg-slate-50 relative pb-16">
          <SearchFilter 
            onSearch={setSearchTerm}
            onCategoryFilter={setCategory}
            onLocationFilter={setLocation}
          />
          <ArtistGrid artists={filteredArtists} />
        </div>
        <ForArtists />
      </main>
      <Footer />
    </>
  );
}
