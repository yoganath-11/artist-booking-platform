"use client";

import { Search, MapPin, SlidersHorizontal } from "lucide-react";

interface SearchFilterProps {
  onSearch: (value: string) => void;
  onCategoryFilter: (category: string) => void;
  onLocationFilter: (location: string) => void;
}

export function SearchFilter({ onSearch, onCategoryFilter, onLocationFilter }: SearchFilterProps) {
  const categories = ["All", "DJ", "Musician", "Dancer", "Magician", "Band"];
  const locations = ["All", "Mumbai, MH", "Delhi, DL", "Bangalore, KA", "Hyderabad, TS", "Chennai, TN", "Goa", "Pune, MH", "Kolkata, WB"];

  return (
    <div className="w-full max-w-5xl mx-auto -mt-8 relative z-20 px-4 md:px-0">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-2 border border-slate-100 flex flex-col md:flex-row items-center gap-2">
        {/* Search Input */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full border-b md:border-b-0 md:border-r border-slate-100">
          <Search className="h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search artists..." 
            className="w-full bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400 font-medium"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        
        {/* Category Select */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full border-b md:border-b-0 md:border-r border-slate-100">
          <SlidersHorizontal className="h-5 w-5 text-slate-400" />
          <select 
            className="w-full bg-transparent border-none outline-none text-slate-800 font-medium cursor-pointer appearance-none"
            onChange={(e) => onCategoryFilter(e.target.value)}
            defaultValue="All"
          >
            <option value="All" disabled hidden>Category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        {/* Location Select */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full">
          <MapPin className="h-5 w-5 text-slate-400" />
          <select 
            className="w-full bg-transparent border-none outline-none text-slate-800 font-medium cursor-pointer appearance-none"
            onChange={(e) => onLocationFilter(e.target.value)}
            defaultValue="All"
          >
            <option value="All" disabled hidden>Location</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
        
        {/* Submit */}
        <a href="#featured-artists" className="w-full md:w-auto mt-2 md:mt-0 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-colors shadow-sm flex items-center justify-center gap-2">
          Search
        </a>
      </div>
    </div>
  );
}
