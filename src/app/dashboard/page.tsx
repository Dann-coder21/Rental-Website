'use client';

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

// ICONS (It's often better to import these from a library like 'react-icons' or as separate SVG components)
const SearchIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const LocationIcon = () => <svg className="h-6 w-6 text-gray-400 group-focus-within:text-violet-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const ChevronDownIcon = () => <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const SunIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.79 1.8-1.79zM1 13h3v-2H1v2zm10 10h2v-3h-2v3zm9-10v-2h3v2h-3zm-1.76 8.16l1.79 1.8 1.79-1.8-1.79-1.79-1.79 1.79zM13 1h-2v3h2V1zm6.24 3.05l-1.79 1.79 1.79 1.8 1.79-1.8-1.79-1.79zM12 6a6 6 0 100 12A6 6 0 0012 6z"/></svg>;
const MoonIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21.64 13a9 9 0 01-10.61 7.35A9 9 0 1011 2.05 7 7 0 0021.64 13z"/></svg>;


export default function HomePage() {
  const router = useRouter();

  // ---------------- UI / THEME ----------------
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

  // ---------------- SEARCH ----------------
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const typeRef = useRef<HTMLDivElement>(null);
  const typeOptions: { value: string; label: string }[] = [
    { value: "", label: "All Types" },
    { value: "house", label: "Houses" },
    { value: "apartment", label: "Apartments" },
    { value: "studio", label: "Studios" },
    { value: "commercial", label: "Commercial" },
  ];

  // ---------------- EXPANDED DATA ----------------
  const featuredRentals = [
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      location: "Manhattan, New York",
      price: "$3,200/mo",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80",
      amenities: ["2 Beds", "2 Baths", "1,200 sqft", "Pool"],
      rating: 4.9,
      description: "Experience luxury redefined with cutting-edge amenities, breathtaking views, and unparalleled comfort in the heart of the city.",
    },
    {
      id: 2,
      title: "Modern Beach House",
      location: "Malibu, California",
      price: "$5,800/mo",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80",
      amenities: ["3 Beds", "2.5 Baths", "1,800 sqft", "Ocean View"],
      rating: 4.8,
      description: "Wake up to the sound of waves in this stunning modern home, featuring panoramic ocean views and direct beach access.",
    },
    {
      id: 3,
      title: "Chic Urban Loft",
      location: "Chicago, Illinois",
      price: "$2,700/mo",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80",
      amenities: ["1 Bed", "1 Bath", "900 sqft", "Rooftop Deck"],
      rating: 4.7,
      description: "A stylish and spacious loft in a converted warehouse, perfect for the creative professional seeking inspiration and city life.",
    },
    {
      id: 4,
      title: "Suburban Family Home",
      location: "Austin, Texas",
      price: "$2,900/mo",
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80",
      amenities: ["4 Beds", "3 Baths", "2,200 sqft", "Backyard"],
      rating: 4.9,
      description: "The perfect family home in a quiet, friendly neighborhood with a spacious backyard and top-rated school district.",
    },
    {
      id: 5,
      title: "Rustic Mountain Cabin",
      location: "Aspen, Colorado",
      price: "$4,500/mo",
      image: "https://images.unsplash.com/photo-1559703248-dca7e94916a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80",
      amenities: ["3 Beds", "2 Baths", "1,600 sqft", "Hot Tub"],
      rating: 4.9,
      description: "Escape to this cozy yet luxurious mountain cabin. Enjoy stunning views, a private hot tub, and world-class skiing just minutes away.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah L.",
      location: "New Renter in Austin",
      quote: "The AI matching was scarily accurate! It found me the perfect apartment in a neighborhood I hadn't even considered. The whole process was seamless.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    },
    {
      name: "Michael B.",
      location: "Property Owner",
      quote: "Listing my property was a breeze. The virtual tour feature attracted high-quality tenants, and it was rented out in less than a week. Highly recommend!",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    },
    {
      name: "Jessica & Tom H.",
      location: "Family moved to Chicago",
      quote: "Moving to a new city is stressful, but this platform made finding a home the easiest part. The neighborhood insights were invaluable for our family.",
      image: "https://images.unsplash.com/photo-1521243329026-69160145b239?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    },
  ];

  // ... (keep all your existing useEffect and handler functions here)
  
  // ---------------- EFFECTS ----------------
  useEffect(() => setIsVisible(true), []);

  // Close custom type dropdown on outside click / Esc
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!typeRef.current) return;
      if (!typeRef.current.contains(e.target as Node)) setIsTypeOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsTypeOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // force light theme; no dark-mode toggling
  useEffect(() => {
    setTheme('light');
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Auto-advance hero slides
  useEffect(() => {
    const t = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % featuredRentals.length);
    }, 6000);
    return () => clearInterval(t);
  }, [featuredRentals.length]);

  // ---------------- THEME TOGGLE ----------------
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  // ---------------- SLIDING CARDS (rail) ----------------
  const railRef = useRef<HTMLDivElement>(null);
  const railIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const startAutoScroll = () => {
    if (railIntervalRef.current) clearInterval(railIntervalRef.current);
    railIntervalRef.current = setInterval(() => {
      if (railRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = railRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 1) { // -1 for precision
          railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollByCards(1);
        }
      }
    }, 4000); // Auto-scroll every 4 seconds
  };

  const stopAutoScroll = () => {
    if (railIntervalRef.current) {
      clearInterval(railIntervalRef.current);
    }
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, []);


  const onMouseDown = (e: React.MouseEvent) => {
    if (!railRef.current) return;
    stopAutoScroll();
    isDownRef.current = true;
    startXRef.current = e.pageX - railRef.current.offsetLeft;
    scrollLeftRef.current = railRef.current.scrollLeft;
  };

  const onMouseLeave = () => {
    isDownRef.current = false;
    startAutoScroll();
  };

  const onMouseUp = () => {
    isDownRef.current = false;
    startAutoScroll();
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDownRef.current || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.2; // drag speed
    railRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const scrollByCards = (dir: number) => {
    if (!railRef.current) return;
    const card = railRef.current.querySelector<HTMLDivElement>('[data-card]');
    const step = card ? card.clientWidth + 16 : 320; // card width + gap
    railRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  // ---------------- SEARCH ----------------
  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (type) params.set("type", type);
    if (maxPrice.trim()) params.set("maxPrice", maxPrice.trim());
    router.push(`/listings${params.toString() ? `?${params}` : ""}`);
  };


  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300">


      <main>
        {/* =================== HERO =================== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* ... (keep your existing beautiful background here) ... */}
           {/* Dynamic Background */}
          <div className="absolute inset-0">
            {/* dark gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-200/40 via-blue-200/40 to-cyan-200/40" />
            {/* soft blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
            {/* grain */}
            <div className="absolute inset-0 opacity-[0.04]">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M0 0h1v1h-1zm10 0h1v1h-1zm20 0h1v1h-1zm30 0h1v1h-1zm40 0h1v1h-1zm50 0h1v1h-1zm60 0h1v1h-1zm70 0h1v1h-1zm80 0h1v1h-1zm90 0h1v1h-1z' /%3E%3C/g%3E%3C/svg%3E")`,
                  backgroundSize: "50px 50px",
                }}
              />
            </div>
          </div>


          <div className="relative z-10 container mx-auto px-6 text-center">
            <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 text-gray-700 border border-black/10 backdrop-blur-md text-sm font-medium mb-8">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  Intelligently matching people with properties
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
                <span className="block mb-2">The Perfect Rental</span>
                <span className="block bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent animate-pulse">
                  Awaits You
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Stop searching, start finding. Our smart AI discovers premium rentals that perfectly match your lifestyle.
              </p>
              
              {/* ... (keep your excellent search bar form here) ... */}
              <div className="bg-white/90 text-gray-900 backdrop-blur-xl rounded-3xl p-6 sm:p-8 max-w-5xl mx-auto mb-16 border border-black/10 shadow-2xl">
                <form onSubmit={onSearch} className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    {/* Location */}
                    <div className="flex-1 relative group">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                           <LocationIcon />
                        </div>
                        <input
                            type="text"
                            name="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Where do you want to live?"
                            className="w-full pl-16 pr-6 py-4 sm:py-5 bg-white text-gray-900 placeholder-gray-500 border border-black/10 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-lg transition-all duration-200"
                        />
                    </div>

                    {/* Type */}
                    <div className="relative group lg:w-48" ref={typeRef}>
                      {/* Field (kept as before, light/dark adaptive) */}
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={isTypeOpen}
                        onClick={() => setIsTypeOpen((s) => !s)}
                        className="w-full text-left px-6 py-4 sm:py-5 bg-white text-gray-900 border border-black/10 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-lg transition-all"
                      >
                        <span>{typeOptions.find(o => o.value === type)?.label ?? 'All Types'}</span>
                        <span className="absolute inset-y-0 right-0 pr-6 flex items-center">
                          <ChevronDownIcon />
                        </span>
                      </button>
                      {/* Dropdown Panel (dark) */}
                      <div
                        role="listbox"
                        className={`absolute left-0 right-0 mt-2 z-20 rounded-2xl border border-white/10 bg-black/90 text-white shadow-xl backdrop-blur-sm overflow-hidden ${isTypeOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'} transition-all`}
                      >
                        {typeOptions.map((opt) => (
                          <button
                            key={opt.value}
                            role="option"
                            aria-selected={type === opt.value}
                            onClick={() => { setType(opt.value); setIsTypeOpen(false); }}
                            className={`w-full text-left px-5 py-3 text-sm md:text-base hover:bg-white/10 ${type === opt.value ? 'bg-white/10' : ''}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Max Price */}
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                            <span className="text-gray-400 text-lg font-semibold">$</span>
                        </div>
                        <input
                            type="number"
                            min={0}
                            step={100}
                            inputMode="numeric"
                            name="maxPrice"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            placeholder="Max Price"
                            className="w-full pl-12 pr-6 py-4 sm:py-5 bg-white text-gray-900 placeholder-gray-500 border border-black/10 rounded-2xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-lg transition-all duration-200"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full lg:w-auto bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-3"
                    >
                        <SearchIcon />
                        Find My Home
                    </button>
                </form>
              </div>
            </div>
          </div>
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* =================== SLIDING CARDS (Rail) =================== */}
        <section id="features" className="py-20 md:py-28 bg-white transition-colors">
          <div className="container mx-auto px-6">
            <div className="flex items-end justify-between mb-6 md:mb-8">
              <h2 className="text-3xl md:text-5xl font-black">Trending Rentals</h2>
              <div className="hidden md:flex gap-2">
                <button onClick={() => scrollByCards(-1)} className="rounded-full p-2 bg-gray-100 hover:bg-gray-200 border border-black/10">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button onClick={() => scrollByCards(1)} className="rounded-full p-2 bg-gray-100 hover:bg-gray-200 border border-black/10">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
            </div>
            <div
              ref={railRef}
              className="overflow-x-auto scrollbar-hide flex gap-4 md:gap-6 snap-x snap-mandatory"
              onMouseDown={onMouseDown}
              onMouseLeave={onMouseLeave}
              onMouseUp={onMouseUp}
              onMouseMove={onMouseMove}
            >
              {featuredRentals.concat(featuredRentals).map((rental, idx) => (
                <div
                  key={`${rental.id}-${idx}`}
                  data-card
                  className="min-w-[280px] max-w-[280px] md:min-w-[340px] md:max-w-[340px] snap-start bg-white rounded-2xl border border-black/10 overflow-hidden shadow hover:shadow-lg transition-shadow"
                >
                  <div className="h-40 md:h-48 relative">
                    <img src={rental.image} alt={rental.title} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute left-3 top-3 bg-black/40 text-white text-xs px-2 py-1 rounded">{rental.price}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold line-clamp-1">{rental.title}</h3>
                    <div className="mt-1 flex items-center text-sm text-gray-600">
                      <LocationIcon />
                      <span className="ml-2 line-clamp-1">{rental.location}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {rental.amenities.slice(0,3).map((a, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-gray-100 border border-black/10">{a}</span>
                      ))}
                    </div>
                    <button className="mt-4 w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white py-2 rounded-xl text-sm font-semibold">View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ... (Keep the rest of your amazing sections: Featured Carousel, Sliding Cards, Value Props, Features, CTA) ... */}
        
        {/* I've added the new sections below and a footer. I've also updated your existing sections with the expanded data and copy. */}

        {/* =================== FEATURED CAROUSEL =================== */}
        <section className="py-24 md:py-32 bg-gray-50 transition-colors">
          <div className="container mx-auto px-6">
            <div className="text-center mb-14 md:mb-20">
              <h2 className="text-4xl md:text-6xl font-black mb-4 md:mb-6">Exceptional Living, Curated for You</h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our handpicked premium properties that redefine modern living.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl">
              {/* Track */}
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredRentals.map((rental) => (
                  <div key={rental.id} className="w-full flex-shrink-0">
                    <div className="flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/5 transition-colors">
                      {/* Image */}
                      <div className="lg:w-3/5 h-80 md:h-96 lg:h-auto relative group">
                        <img
                          src={rental.image}
                          alt={rental.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute top-6 md:top-8 left-6 md:left-8">
                          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs md:text-sm font-bold backdrop-blur-sm">
                            ⭐ Featured
                          </span>
                        </div>
                        <div className="absolute top-6 md:top-8 right-6 md:right-8">
                          <span className="inline-flex items-center px-3 py-2 rounded-full bg-black/30 backdrop-blur-md text-white text-xs md:text-sm font-semibold">
                            ⭐ {rental.rating}
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="lg:w-2/5 p-8 md:p-12 flex flex-col justify-center">
                        <h3 className="text-2xl md:text-4xl font-black mb-4 md:mb-6 leading-tight">
                          {rental.title}
                        </h3>
                        <div className="flex items-center text-gray-700 mb-6 md:mb-8">
                           <LocationIcon />
                          <span className="text-base md:text-lg ml-3">{rental.location}</span>
                        </div>
                        <div className="mb-6 md:mb-8">
                          <span className="text-3xl md:text-5xl font-black bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                            {rental.price}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-10">
                          {rental.amenities.map((amenity, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold rounded-full border border-black/10"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
                          {rental.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                            View Details
                          </button>
                          <button className="flex-1 bg-transparent border-2 border-violet-500 text-violet-500 hover:bg-violet-500 hover:text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3">
                            Book a Tour
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Arrows & Indicators */}
              <button
                aria-label="Previous slide"
                onClick={() => setCurrentSlide((s) => (s - 1 + featuredRentals.length) % featuredRentals.length)}
                className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 shadow"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button
                aria-label="Next slide"
                onClick={() => setCurrentSlide((s) => (s + 1) % featuredRentals.length)}
                className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 shadow"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {featuredRentals.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${i === currentSlide ? 'bg-violet-500 w-6' : 'bg-white/60 hover:bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================== HOW IT WORKS [NEW SECTION] =================== */}
        <section id="how-it-works" className="py-24 md:py-32 bg-white dark:bg-black transition-colors">
            <div className="container mx-auto px-6">
                <div className="text-center mb-14 md:mb-20">
                    <h2 className="text-4xl md:text-6xl font-black mb-4 md:mb-6">Find Your Home in 3 Simple Steps</h2>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Our streamlined process makes renting faster, smarter, and stress-free.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-violet-500/10 to-pink-500/10 dark:from-violet-500/20 dark:to-pink-500/20 rounded-3xl flex items-center justify-center mb-6">
                            <svg className="w-12 h-12 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l-2.293-2.293a1 1 0 010-1.414l7-7a1 1 0 011.414 0l7 7a1 1 0 010 1.414L15 21m-5-5a2 2 0 100 4 2 2 0 000-4z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">1. Search & Discover</h3>
                        <p className="text-gray-600 dark:text-gray-400">Tell us what you're looking for. Our AI analyzes thousands of listings to find your perfect match based on location, lifestyle, and budget.</p>
                    </div>
                    {/* Step 2 */}
                    <div className="flex flex-col items-center">
                         <div className="w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 dark:from-emerald-500/20 dark:to-cyan-500/20 rounded-3xl flex items-center justify-center mb-6">
                            <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">2. Tour Virtually</h3>
                        <p className="text-gray-600 dark:text-gray-400">Explore properties from anywhere with our immersive 360° virtual tours. Schedule in-person visits for your top choices with just one click.</p>
                    </div>
                     {/* Step 3 */}
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-pink-500/10 to-orange-500/10 dark:from-pink-500/20 dark:to-orange-500/20 rounded-3xl flex items-center justify-center mb-6">
                            <svg className="w-12 h-12 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">3. Apply & Secure</h3>
                        <p className="text-gray-600 dark:text-gray-400">Our secure, standardized application process makes it simple. Sign your lease digitally and get ready to move into your new dream space.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* =================== TESTIMONIALS [NEW SECTION] =================== */}
        <section id="testimonials" className="py-24 md:py-32 bg-gray-50 dark:bg-black transition-colors">
            <div className="container mx-auto px-6">
                 <div className="text-center mb-14 md:mb-20">
                    <h2 className="text-4xl md:text-6xl font-black mb-4 md:mb-6">Loved by Renters and Owners Alike</h2>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Don't just take our word for it. Here's what our community is saying.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white dark:bg-gray-900/50 p-8 rounded-3xl shadow-lg border border-black/5 dark:border-white/10 flex flex-col">
                            <div className="flex-grow mb-6">
                                <svg className="w-10 h-10 text-violet-300 dark:text-violet-600 mb-4" viewBox="0 0 44 32" fill="currentColor"><path d="M10.213 32a2.43 2.43 0 01-1.792-.752L.752 23.58A2.522 2.522 0 010 21.787V2.52A2.52 2.52 0 012.52 0h15.12A2.52 2.52 0 0120.16 2.52v12.6c0 1.94-.336 3.612-1.008 4.956-.672 1.344-1.68 2.448-3.024 3.228-1.26.78-2.688 1.152-4.452 1.152-.672 0-1.26-.084-1.848-.168-3.024 2.184-4.536 3.36-4.62 3.444a2.43 2.43 0 01-1.792.752zm23.688 0a2.43 2.43 0 01-1.792-.752L24.44 23.58a2.522 2.522 0 01-.752-1.793V2.52A2.52 2.52 0 0126.208 0h15.12A2.52 2.52 0 0144 2.52v12.6c0 1.94-.336 3.612-1.008 4.956-.672 1.344-1.68 2.448-3.024 3.228-1.26.78-2.688 1.152-4.452 1.152-.672 0-1.26-.084-1.848-.168-3.024 2.184-4.536 3.36-4.62 3.444a2.43 2.43 0 01-1.792.752z" /></svg>
                                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{testimonial.quote}</p>
                            </div>
                            <div className="flex items-center">
                                <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                                <div className="ml-4">
                                    <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ... (Your other sections would go here) ... */}
        {/* =================== CTA (Final Section) =================== */}
        <section className="py-24 md:py-32 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 dark:from-violet-900 dark:via-purple-900 dark:to-pink-900 relative overflow-hidden">
          {/* ... (keep your existing beautiful background here) ... */}
            <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-16 md:top-20 left-10 md:left-20 w-64 md:w-96 h-64 md:h-96 bg-gradient-to-r from-violet-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-16 md:bottom-20 right-10 md:right-20 w-56 md:w-80 h-56 md:h-80 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-64 h-48 md:h-64 bg-gradient-to-r from-pink-500/20 to-violet-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
            </div>
          </div>

          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 md:mb-8 leading-tight">
              Ready to Find Your
              <span className="block bg-gradient-to-r from-white/80 to-purple-200 dark:from-violet-400 dark:to-pink-400 bg-clip-text text-transparent">
                Dream Space?
              </span>
            </h2>

            <p className="text-lg md:text-xl text-purple-100 mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed">
              Your next chapter starts here. Join thousands of happy renters and begin your search for the perfect home today.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 max-w-2xl mx-auto">
              <button className="group bg-white hover:bg-gray-100 text-gray-900 px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-3 md:gap-4">
                Start Exploring
              </button>
              <button className="group bg-black/20 hover:bg-black/30 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-3 md:gap-4 relative overflow-hidden">
                List Your Property
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Floating theme toggle (since page-level header was removed) */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="fixed bottom-5 right-5 z-40 rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/50 backdrop-blur-md p-3 shadow-lg hover:shadow-xl transition"
      >
        {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
      </button>

      {/* =================== FOOTER [NEW SECTION] =================== */}
      <footer className="bg-gray-100 dark:bg-gray-900/50 text-gray-600 dark:text-gray-400">
        <div className="container mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Column 1: Brand */}
                <div className="md:col-span-1">
                     <h3 className="text-2xl font-black bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent mb-4">
                        DreamSpace
                    </h3>
                    <p className="text-sm leading-relaxed mb-4">The future of renting is here. Intelligently matching people with properties they'll love.</p>
                     <div className="flex space-x-4">
                        <a href="#" aria-label="Facebook" className="hover:text-violet-500 transition-colors">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.494v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                        </a>
                         <a href="#" aria-label="Twitter" className="hover:text-violet-500 transition-colors">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.218 3.799 4.654-.753.205-1.535.251-2.325.137.625 1.9 2.445 3.288 4.6 3.325-1.796 1.405-4.065 2.24-6.517 2.24-.423 0-.84-.023-1.249-.074 2.325 1.496 5.093 2.368 8.046 2.368 9.657 0 14.935-7.996 14.935-14.935 0-.227-.005-.453-.015-.678.96-.69 1.795-1.558 2.458-2.548z"/></svg>
                        </a>
                         <a href="#" aria-label="Instagram" className="hover:text-violet-500 transition-colors">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/></svg>
                        </a>
                    </div>
                </div>
                {/* Column 2: Renters */}
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4">For Renters</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Find a Home</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Apartments</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Houses</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Neighborhood Guides</a></li>
                    </ul>
                </div>
                {/* Column 3: Owners */}
                 <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4">For Owners</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-violet-500 transition-colors">List Your Property</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Pricing & Plans</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Owner Resources</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Landlord Login</a></li>
                    </ul>
                </div>
                {/* Column 4: Company */}
                 <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-4">Company</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-violet-500 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Press</a></li>
                        <li><a href="#" className="hover:text-violet-500 transition-colors">Contact Us</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} DreamSpace, Inc. All rights reserved.</p>
            </div>
        </div>
      </footer>

    </div>
  );
}
