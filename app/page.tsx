"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const PHONE = "917671968155";

const carouselImages: string[] = [
  "/images/pg1.webp",
  "/images/pg2.webp",
  "/images/pg3.webp",
  "/images/pg4.webp",
  "/images/pg5.webp",
  "/images/pg6.webp",
  "/images/pg7.webp",
  "/images/pg8.webp",
  "/images/pg9.webp",
  "/images/pg10.webp",
  "/images/pg11.webp",
  "/images/pg12.webp",
  "/images/pg13.webp",
  "/images/pg14.webp",
  "/images/pg15.webp",
  "/images/pg16.webp",
  "/images/pg17.webp",
  "/images/pg18.webp",
  "/images/pg19.webp",
  "/images/pg20.webp",
];

const features = [
  { icon: "bed", title: "Furnished Rooms", desc: "Comfortable beds, cupboards, and fans in every room.", image: "/features/furnished.webp" },
  { icon: "wifi", title: "Free Wi-Fi", desc: "High-speed internet available 24/7 for all residents.", image: "/features/wifi.webp" },
  { icon: "food", title: "Meals Included", desc: "Healthy home-cooked meals served daily.", image: "/features/meals.webp" },
  { icon: "bath", title: "Clean Bathrooms", desc: "Well-maintained attached and common bathrooms.", image: "/features/bathrooms.webp" },
  { icon: "lock", title: "Secure & Safe", desc: "CCTV surveillance and secure entry for peace of mind.", image: "/features/secure.webp" },
  { icon: "power", title: "24/7 Electricity", desc: "Uninterrupted power supply , water with backup.", image: "/features/electricity.webp" },
];

const DOT_COUNT = 4;

function getDotIndex(imageIndex: number, total: number): number {
  return Math.floor((imageIndex / total) * DOT_COUNT);
}

export default function Home() {
  const [current, setCurrent] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    // Official counter launch date: Right now
    const launchDate = new Date('2026-06-03T08:55:00Z').getTime(); 
    const now = new Date().getTime();
    
    // Calculate how many hours have passed since launch
    const hoursSinceLaunch = Math.floor((now - launchDate) / (1000 * 60 * 60));
    
    // Start exactly at 1, and organically simulate a new visit every ~3 hours
    let calculatedCount = 1 + Math.max(0, Math.floor(hoursSinceLaunch / 3));

    setVisitorCount(calculatedCount);
  }, []);

  const handleManualAction = () => {
    setIsPaused(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsPaused(false), 10000);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeDot = getDotIndex(current, carouselImages.length);

  function goToDot(dotIndex: number) {
    handleManualAction();
    const target = Math.floor((dotIndex / DOT_COUNT) * carouselImages.length);
    setCurrent(target);
  }

  function nextImage() {
    handleManualAction();
    setCurrent((prev) => (prev + 1) % carouselImages.length);
  }

  function prevImage() {
    handleManualAction();
    setCurrent((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
  }

  // Touch handlers
  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEndHandler = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-green-700 text-white text-center py-4 shadow-md relative">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide">Nani Gents PG</h1>
        <p className="text-green-100 mt-1 text-xs md:text-sm tracking-widest uppercase">Comfortable - Affordable - Homely</p>
        
        <div className="absolute top-2 right-2 md:top-4 md:right-6 flex items-center gap-1.5 md:gap-2 bg-green-800/60 border border-green-600 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full shadow-inner">
          <svg className="w-3 h-3 md:w-4 md:h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          <span className="text-[10px] md:text-xs font-semibold text-green-100 tracking-wider">
            {visitorCount !== null ? `${visitorCount} VISITS` : "..."}
          </span>
        </div>
      </header>

      <section className="max-w-5xl mx-auto mt-10 px-4 flex flex-col md:flex-row gap-8 items-center md:items-start justify-center">
        <div className="w-full md:w-1/2 flex justify-center">
          <div 
            className="relative w-full max-w-[420px] md:max-w-none md:w-[650px] rounded-2xl overflow-hidden shadow-xl bg-gray-50 group" 
            style={{ aspectRatio: "3/4" }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEndHandler}
          >
            {carouselImages.map((src, i) => (
              <div key={i} className={"absolute inset-2 md:inset-4 transition-opacity duration-700 " + (i === current ? "opacity-100" : "opacity-0 pointer-events-none")}>
                <Image src={src} alt={"PG Image " + (i + 1)} fill className="object-contain" priority={i === 0} />
              </div>
            ))}
            
            <button 
              onClick={prevImage}
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/70 hover:bg-white text-green-800 rounded-full items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all z-20"
              aria-label="Previous Image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            
            <button 
              onClick={nextImage}
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/70 hover:bg-white text-green-800 rounded-full items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all z-20"
              aria-label="Next Image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 bg-black/30 px-3 py-2 rounded-full">
              {Array.from({ length: DOT_COUNT }).map((_, i) => (
                <button key={i} onClick={() => goToDot(i)} className={"w-2.5 h-2.5 rounded-full transition-all " + (i === activeDot ? "bg-white scale-125" : "bg-white/50")} />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center justify-start gap-6 text-center">
          <div className="hidden md:block">
            <h2 className="text-3xl font-bold text-green-700">Nani Gents PG</h2>
            <p className="text-gray-500 mt-2 text-base leading-relaxed">A safe, clean and homely PG for working professionals and students in Bengaluru.</p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-2xl p-6 w-full shadow-sm">
            <p className="text-green-800 font-semibold text-lg mb-4">Contact Us</p>
            <div className="flex flex-row justify-center gap-6">
              <a href="tel:+917671968155" className="flex flex-col items-center gap-2 group" aria-label="Call Now">
                <div className="flex items-center justify-center w-14 h-14 bg-green-600 group-hover:bg-green-700 group-hover:scale-110 text-white rounded-full shadow transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <span className="text-xs font-semibold text-green-800">Call</span>
              </a>
              <a href="https://wa.me/917671968155?text=Hello%20Nani%20PG%2C%20I%20am%20looking%20for%20a%20PG.%20Is%20there%20a%20room%20available%3F" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group" aria-label="WhatsApp">
                <div className="flex items-center justify-center w-14 h-14 bg-emerald-500 group-hover:bg-emerald-600 group-hover:scale-110 text-white rounded-full shadow transition-all">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <span className="text-xs font-semibold text-emerald-700">WhatsApp</span>
              </a>
              <a href="sms:+917671968155" className="flex flex-col items-center gap-2 group" aria-label="Message">
                <div className="flex items-center justify-center w-14 h-14 bg-teal-500 group-hover:bg-teal-600 group-hover:scale-110 text-white rounded-full shadow transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                </div>
                <span className="text-xs font-semibold text-teal-700">SMS</span>
              </a>
            </div>
          </div>
          <p className="text-gray-400 text-sm px-4">Banashankari Stage 6, Srinivasapura, Ganakal Village, Bengaluru, Karnataka 560060</p>
          
          <a href="https://maps.app.goo.gl/keAVS2FYwqwhkST26" target="_blank" rel="noopener noreferrer" className="w-full max-w-sm rounded-2xl overflow-hidden shadow-sm border border-green-100 hover:shadow-md transition-all relative block group" style={{ aspectRatio: "2/1" }}>
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80" alt="Map Location Placeholder" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-green-900/10 group-hover:bg-transparent transition-colors flex items-center justify-center">
              <div className="bg-white text-green-700 px-5 py-2.5 rounded-full font-bold shadow-lg flex items-center gap-2 transform group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                View on Google Maps
              </div>
            </div>
          </a>
        </div>
      </section>

      <section className="mt-16 max-w-4xl mx-auto px-6 pb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-700">Why Choose Nani PG?</h2>
          <p className="text-gray-500 mt-2">Everything you need, nothing you do not.</p>
        </div>
        <div className="flex flex-col gap-16 mt-12">
          {features.map((f, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={i} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
                <div className="w-full md:w-1/2">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-green-50 border border-green-100 flex items-center justify-center">
                    <span className="text-green-400 font-medium absolute z-0 text-sm px-4 text-center">Missing image:<br/>Add to public{f.image}</span>
                    <img src={f.image} alt={f.title} className="w-full h-full object-cover relative z-10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-2 md:px-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-green-800">{f.title}</h3>
                  <p className="text-gray-600 mt-4 text-lg leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="bg-green-700 text-white text-center py-4 text-sm">
        2025 Nani Gents PG - Bengaluru - All Rights Reserved
      </footer>
    </main>
  );
}
