"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const stories = [
  {
    id: 1,
    name: "Andi Pratama",
    batch: "Alumni SR 2021",
    job: "Teknisi Pemeliharaan",
    company: "PT PLN (Persero)",
    quote: "Dulu saya hampir putus sekolah karena biaya. Sekarang saya bisa bantu orang tua dan punya mimpi lebih besar.",
    image: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&q=80",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    batch: "Alumni SR 2022",
    job: "Staf Administrasi Logistik",
    company: "PT Pupuk Indonesia",
    quote: "Sekolah Rakyat membuka jalan bagi saya untuk belajar dan mendapatkan pekerjaan yang layak untuk keluarga saya.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
];

export default function AlumniCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % stories.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);

  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex"
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
            style={{ backgroundImage: `url(${stories[currentIndex].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />

          {/* Content */}
          <div className="relative z-10 p-6 flex flex-col justify-end h-full w-2/3">
            <Quote className="text-blue-400 w-8 h-8 mb-4 opacity-50" />
            <p className="text-white text-lg font-medium leading-relaxed mb-6 italic">
              "{stories[currentIndex].quote}"
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-500 mr-4">
                <img 
                  src={stories[currentIndex].image} 
                  alt={stories[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-white font-bold">{stories[currentIndex].name}</p>
                <p className="text-blue-300 text-sm mb-1">{stories[currentIndex].batch}</p>
                <p className="text-gray-300 text-xs">
                  {stories[currentIndex].job} <br/>
                  <span className="text-gray-400">{stories[currentIndex].company}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 flex space-x-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={prev} className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button onClick={next} className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-1.5 z-20">
        {stories.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? "w-4 bg-blue-500" : "w-1.5 bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
