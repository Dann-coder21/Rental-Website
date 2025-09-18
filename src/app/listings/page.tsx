"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Rental = {
  id: number;
  title: string;
  price: number;
  location: string;
  type: "apartment" | "studio" | "house" | "commercial";
  bedrooms: number;
  bathrooms: number;
  area: number;
  features: string[];
  image: string;
  rating: number;
  reviews: number;
  available: boolean;
  datePosted: string;
};

export default function ListingsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [grid, setGrid] = useState<"cards" | "list">("cards");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sample data (same as yours)
  const rentals: Rental[] = [
    { id: 1, title: "Luxury 2-Bedroom Apartment in Kilimani", price: 45000, location: "Kilimani, Nairobi", type: "apartment", bedrooms: 2, bathrooms: 2, area: 120, features: ["Parking", "Gym", "Swimming Pool", "Security"], image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop", rating: 4.8, reviews: 24, available: true, datePosted: "2024-01-15" },
    { id: 2, title: "Modern Studio in Westlands", price: 25000, location: "Westlands, Nairobi", type: "studio", bedrooms: 1, bathrooms: 1, area: 45, features: ["Furnished", "WiFi", "Parking", "Security"], image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop", rating: 4.5, reviews: 18, available: true, datePosted: "2024-01-20" },
    { id: 3, title: "Spacious 3-Bedroom House in Karen", price: 80000, location: "Karen, Nairobi", type: "house", bedrooms: 3, bathrooms: 3, area: 200, features: ["Garden", "Garage", "Study Room", "DSQ"], image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop", rating: 4.9, reviews: 31, available: true, datePosted: "2024-01-18" },
    { id: 4, title: "Commercial Space in CBD", price: 120000, location: "CBD, Nairobi", type: "commercial", bedrooms: 0, bathrooms: 2, area: 180, features: ["Reception Area", "Conference Room", "Parking", "AC"], image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop", rating: 4.6, reviews: 12, available: true, datePosted: "2024-01-22" },
    { id: 5, title: "Cozy 1-Bedroom in South B", price: 18000, location: "South B, Nairobi", type: "apartment", bedrooms: 1, bathrooms: 1, area: 65, features: ["Balcony", "Parking", "Water Backup"], image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop", rating: 4.3, reviews: 15, available: false, datePosted: "2024-01-10" },
    { id: 6, title: "Executive 4-Bedroom Villa in Runda", price: 150000, location: "Runda, Nairobi", type: "house", bedrooms: 4, bathrooms: 4, area: 350, features: ["Swimming Pool", "Garden", "Staff Quarters", "Solar"], image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop", rating: 5.0, reviews: 8, available: true, datePosted: "2024-01-25" },
  ];

  const formatKES = (n: number) => `KES ${n.toLocaleString()}`;

  // Filtering + sorting (memoized)
  const filtered = useMemo(() => {
    return rentals
      .filter((r) => {
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch = !q || r.title.toLowerCase().includes(q) || r.location.toLowerCase().includes(q);
        const matchesType = !selectedType || r.type === selectedType;
        const matchesPrice =
          !priceRange ||
          (priceRange === "low" && r.price <= 30000) ||
          (priceRange === "medium" && r.price > 30000 && r.price <= 80000) ||
          (priceRange === "high" && r.price > 80000);
        return matchesSearch && matchesType && matchesPrice;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-low":
            return a.price - b.price;
          case "price-high":
            return b.price - a.price;
          case "rating":
            return b.rating - a.rating;
          default:
            return new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime();
        }
      });
  }, [rentals, searchTerm, selectedType, priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-transparent text-neutral-100">
      {/* Header / Actions */}
      <section className="w-full px-3 sm:px-4 lg:px-6 py-6">
        <div className="rounded-2xl border border-white/10 bg-neutral-900/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.4)] ring-1 ring-black/50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Available Rentals</h1>
              <p className="text-neutral-300 mt-1">Discover {rentals.length} properties available for rent</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setMobileFiltersOpen((s) => !s)}
                className="md:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10"
                aria-expanded={mobileFiltersOpen}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18v2H3V5Zm4 6h10v2H7v-2Zm-2 6h14v2H5v-2Z"/></svg>
                Filters
              </button>

              <Link
                href="/dashboard/owner"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white px-4 py-2 font-semibold shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                List Property
              </Link>
            </div>
          </div>

          {/* Quick search / sort row (desktop) */}
          <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-3 mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by location or name…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="">All Types</option>
                <option value="apartment">Apartments</option>
                <option value="house">Houses</option>
                <option value="studio">Studios</option>
                <option value="commercial">Commercial</option>
              </select>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="">All Prices</option>
                <option value="low">Under KES 30,000</option>
                <option value="medium">KES 30,000 – 80,000</option>
                <option value="high">Above KES 80,000</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setGrid("list")}
                className={`p-2 rounded-lg border ${grid === "list" ? "bg-white/10 border-white/20" : "border-white/10 hover:bg-white/5"}`}
                aria-label="List view"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
              </button>
              <button
                onClick={() => setGrid("cards")}
                className={`p-2 rounded-lg border ${grid === "cards" ? "bg-white/10 border-white/20" : "border-white/10 hover:bg-white/5"}`}
                aria-label="Grid view"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"/></svg>
              </button>
              <button
                onClick={() => {
                  setSearchTerm(""); setSelectedType(""); setPriceRange(""); setSortBy("newest");
                }}
                className="ml-2 text-teal-300 hover:text-teal-200"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Mobile filter drawer */}
          {mobileFiltersOpen && (
            <div className="md:hidden mt-4 rounded-xl border border-white/10 bg-neutral-900/70 backdrop-blur-xl p-4 space-y-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by location or name…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
              </div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="">All Types</option>
                <option value="apartment">Apartments</option>
                <option value="house">Houses</option>
                <option value="studio">Studios</option>
                <option value="commercial">Commercial</option>
              </select>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="">All Prices</option>
                <option value="low">Under KES 30,000</option>
                <option value="medium">KES 30,000 – 80,000</option>
                <option value="high">Above KES 80,000</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex items-center justify-between pt-1">
                <div className="inline-flex rounded-lg border border-white/10 overflow-hidden">
                  <button
                    onClick={() => setGrid("list")}
                    className={`px-3 py-2 text-sm ${grid === "list" ? "bg-white/10" : "bg-white/0 hover:bg-white/5"}`}
                  >
                    List
                  </button>
                  <button
                    onClick={() => setGrid("cards")}
                    className={`px-3 py-2 text-sm ${grid === "cards" ? "bg-white/10" : "bg-white/0 hover:bg-white/5"}`}
                  >
                    Grid
                  </button>
                </div>
                <button
                  onClick={() => {
                    setSearchTerm(""); setSelectedType(""); setPriceRange(""); setSortBy("newest"); setMobileFiltersOpen(false);
                  }}
                  className="text-teal-300 hover:text-teal-200 text-sm"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results & Sidebar (desktop sticky filters) */}
      <section className="w-full px-3 sm:px-4 lg:px-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)] gap-6">
          {/* Desktop Filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-white/10 bg-neutral-900/60 backdrop-blur-md p-5">
              <h3 className="text-lg font-semibold mb-4">Filters</h3>
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by location or name…"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                  </div>
                </div>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
                >
                  <option value="">All Types</option>
                  <option value="apartment">Apartments</option>
                  <option value="house">Houses</option>
                  <option value="studio">Studios</option>
                  <option value="commercial">Commercial</option>
                </select>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
                >
                  <option value="">All Prices</option>
                  <option value="low">Under KES 30,000</option>
                  <option value="medium">KES 30,000 – 80,000</option>
                  <option value="high">Above KES 80,000</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-3 rounded-lg border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-teal-500/60"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <button
                  onClick={() => { setSearchTerm(""); setSelectedType(""); setPriceRange(""); setSortBy("newest"); }}
                  className="w-full mt-1 text-teal-300 hover:text-teal-200 font-medium py-2"
                >
                  Clear All
                </button>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-neutral-300">
                Showing <span className="font-semibold text-neutral-100">{filtered.length}</span> of {rentals.length} properties
              </p>
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-neutral-400">View:</span>
                <button
                  onClick={() => setGrid("list")}
                  className={`p-2 rounded-lg border ${grid === "list" ? "bg-white/10 border-white/20" : "border-white/10 hover:bg-white/5"}`}
                  aria-label="List view"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
                </button>
                <button
                  onClick={() => setGrid("cards")}
                  className={`p-2 rounded-lg border ${grid === "cards" ? "bg-white/10 border-white/20" : "border-white/10 hover:bg-white/5"}`}
                  aria-label="Grid view"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"/></svg>
                </button>
              </div>
            </div>

            {/* Cards/List */}
            {filtered.length > 0 ? (
              grid === "cards" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((r) => (
                    <Link key={r.id} href={`/rental/${r.id}`} className="group focus:outline-none">
                      <div className="rounded-xl border border-white/10 bg-neutral-900/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden hover:border-white/20 transition-all">
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={r.image}
                            alt={r.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* badges */}
                          <div className="absolute top-3 left-3 flex gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${r.available ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
                              {r.available ? "Available" : "Rented"}
                            </span>
                            {r.type !== "commercial" && (
                              <span className="px-2 py-1 rounded-full text-xs bg-white/10 backdrop-blur text-neutral-100 border border-white/20">
                                {r.bedrooms} bd · {r.bathrooms} ba
                              </span>
                            )}
                          </div>
                          <div className="absolute top-3 right-3">
                            <button
                              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 p-2 rounded-full backdrop-blur transition"
                              aria-label="Save to favorites"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 10-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 10-6.364 0z" />
                              </svg>
                            </button>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h3 className="text-lg font-semibold line-clamp-2 group-hover:text-teal-300">
                            {r.title}
                          </h3>
                          <div className="flex items-center text-neutral-300 mt-1">
                            <svg className="w-4 h-4 mr-1 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                            </svg>
                            <span className="text-sm">{r.location}</span>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="text-xl font-bold text-teal-300">
                              {formatKES(r.price)} <span className="text-sm font-normal text-neutral-400">/month</span>
                            </div>
                            <div className="flex items-center">
                              <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                              <span className="text-sm text-neutral-300">{r.rating} ({r.reviews})</span>
                            </div>
                          </div>

                          {r.type !== "commercial" && (
                            <div className="mt-3 flex items-center text-neutral-300 gap-4">
                              <span className="text-sm">{r.bedrooms} bed</span>
                              <span className="text-sm">{r.bathrooms} bath</span>
                              <span className="text-sm">{r.area} m²</span>
                            </div>
                          )}

                          <div className="mt-3 flex flex-wrap gap-1">
                            {r.features.slice(0, 3).map((f, i) => (
                              <span key={i} className="bg-white/5 text-neutral-200 border border-white/10 px-2 py-1 rounded text-xs">
                                {f}
                              </span>
                            ))}
                            {r.features.length > 3 && (
                              <span className="text-teal-300 text-xs">+{r.features.length - 3} more</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                // List view (wide rows)
                <div className="space-y-4">
                  {filtered.map((r) => (
                    <Link key={r.id} href={`/rental/${r.id}`} className="group block">
                      <div className="rounded-xl border border-white/10 bg-neutral-900/60 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden hover:border-white/20 transition-all">
                        <div className="grid grid-cols-1 md:grid-cols-[320px_minmax(0,1fr)]">
                          <div className="relative h-48 md:h-full">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={r.image} alt={r.title} className="w-full h-full object-cover md:aspect-video" />
                            <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${r.available ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
                              {r.available ? "Available" : "Rented"}
                            </span>
                          </div>
                          <div className="p-5 flex flex-col justify-between">
                            <div>
                              <h3 className="text-xl font-semibold group-hover:text-teal-300">{r.title}</h3>
                              <div className="mt-1 text-neutral-300 flex items-center">
                                <svg className="w-4 h-4 mr-1 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                </svg>
                                {r.location}
                              </div>
                              <div className="mt-3 flex flex-wrap items-center gap-4 text-neutral-300">
                                {r.type !== "commercial" && (
                                  <>
                                    <span>{r.bedrooms} bed</span>
                                    <span>{r.bathrooms} bath</span>
                                    <span>{r.area} m²</span>
                                  </>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                  </svg>
                                  {r.rating} ({r.reviews})
                                </span>
                              </div>
                              <div className="mt-3 flex flex-wrap gap-1">
                                {r.features.slice(0, 5).map((f, i) => (
                                  <span key={i} className="bg-white/5 text-neutral-200 border border-white/10 px-2 py-1 rounded text-xs">{f}</span>
                                ))}
                              </div>
                            </div>
                            <div className="mt-4 md:mt-0 md:self-end text-right">
                              <div className="text-2xl font-bold text-teal-300">
                                {formatKES(r.price)} <span className="text-sm font-normal text-neutral-400">/month</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )
            ) : (
              // Empty state
              <div className="text-center py-16 rounded-xl border border-white/10 bg-neutral-900/50 backdrop-blur">
                <svg className="mx-auto h-12 w-12 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-base font-semibold text-neutral-100">No properties found</h3>
                <p className="mt-1 text-sm text-neutral-400">Try adjusting your filters to see more results.</p>
              </div>
            )}

            {/* Load More (placeholder) */}
            {filtered.length > 0 && (
              <div className="text-center mt-10">
                <button className="px-6 py-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10">
                  Load More Properties
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
