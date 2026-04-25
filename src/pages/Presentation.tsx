import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { usePresentationData } from '../hooks/usePresentationData';
import type { PresentationSection as SectionData, StoredImage } from '../hooks/usePresentationData';
import { X, Maximize2 } from 'lucide-react';

export function Presentation() {
  const { data, isLoading } = usePresentationData();
  const [fullscreenImage, setFullscreenImage] = useState<StoredImage | null>(null);

  // Handle ESC mapping for fullscreen image
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreenImage) {
        setFullscreenImage(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [fullscreenImage]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
           className="w-12 h-12 border-2 border-red-600/20 border-t-red-600 rounded-full animate-spin"
        />
      </div>
    );
  }

  const { home, presentations, ending } = data;

  return (
    <div className="bg-black text-white selection:bg-red-600/30 font-sans">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 p-4 z-50 flex items-center justify-start pointer-events-none">
        <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md px-3 py-2 rounded-xl border border-white/5 pointer-events-auto shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          {/* HSBC Simple Hexagon Logo Approximated with SVG */}
          <div className="w-5 h-5 md:w-6 md:h-6 text-[#db0011]">
            <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <polygon points="0 50, 25 0, 75 0, 100 50, 75 100, 25 100" fill="currentColor" opacity="0" stroke="currentColor" strokeWidth="2"/>
              <polygon points="50 50, 0 50, 25 0" fill="currentColor" />
              <polygon points="50 50, 100 50, 75 100" fill="currentColor" />
              <polygon points="50 50, 25 100, 75 100" fill="currentColor" />
              <polygon points="50 50, 75 0, 25 0" fill="currentColor" />
            </svg>
          </div>
          <div className="w-px h-4 bg-white/20 mx-1"></div>
          <h1 className="text-xs md:text-sm font-medium tracking-wide">
            {home.projectName || 'HSBC Project'}
          </h1>
        </div>
      </header>

      {/* Side Navigation */}
      <nav className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 items-center" aria-label="Section navigation">
         <a href="#home" title="Home" className="block w-2.5 h-2.5 rounded-full bg-white/30 hover:bg-white hover:scale-125 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
         {presentations.map((p, i) => (
            <a key={p.id} href={`#section-${p.id}`} title={p.title} className="block w-2 h-2 rounded-full bg-white/30 hover:bg-[#db0011] hover:scale-125 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
         ))}
         <a href="#ending" title="Ending" className="block w-2.5 h-2.5 rounded-full bg-white/30 hover:bg-white hover:scale-125 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
      </nav>

      <HeroSection home={home} />

      {presentations.map((p) => (
        <HorizontalScrollSection key={p.id} section={p} onImageClick={setFullscreenImage} />
      ))}

      <GridParallaxSection ending={ending} onImageClick={setFullscreenImage} />

      {/* Fullscreen Image Overlay */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setFullscreenImage(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setFullscreenImage(null); }}
              className="absolute top-6 right-6 md:top-10 md:right-10 p-3 bg-white/10 hover:bg-red-600 rounded-full text-white transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={fullscreenImage.url}
              alt={fullscreenImage.caption || 'Fullscreen image'}
              className="w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            {fullscreenImage.caption && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-xl md:text-2xl text-white font-medium text-center"
              >
                {fullscreenImage.caption}
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroSection({ home }: { home: any }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  
  const heroScale = useTransform(heroProgress, [0, 0.2], [1, 1.25]);
  const heroOpacity = useTransform(heroProgress, [0, 0.15], [1, 0]);
  const heroTextY = useTransform(heroProgress, [0, 0.1], [0, 150]);
  const heroBlur = useTransform(heroProgress, [0, 0.2], ["blur(0px)", "blur(10px)"]);

  return (
    <section id="home" ref={containerRef} className="h-[200vh] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        <motion.div 
          className="absolute inset-0 z-0 bg-gradient-to-b from-black via-[#0f0000] to-[#050505]"
          style={{ opacity: heroOpacity }}
        />
        
        {/* Animated Background Textures */}
        <motion.div className="absolute inset-0 opacity-20 pointer-events-none" style={{ filter: heroBlur }}>
          <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#db0011]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-red-900/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
        </motion.div>
        
        <motion.div 
          className="relative z-10 flex flex-col items-center px-6 mt-16 md:mt-0"
          style={{ opacity: heroOpacity, y: heroTextY }}
        >
          {home.subtitle && (
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-[#db0011] tracking-[0.2em] uppercase text-sm md:text-base font-bold mb-6 drop-shadow-md"
            >
              {home.subtitle}
            </motion.h2>
          )}

          {home.title && (
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} // smooth ease-out spring-like curve
              className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-center max-w-6xl leading-[1.05] whitespace-pre-wrap bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70 drop-shadow-2xl"
            >
              {home.title}
            </motion.h1>
          )}
        </motion.div>

        <motion.div
          className="absolute inset-0 z-0 flex flex-col justify-end items-center pb-[5vh] pointer-events-none"
          style={{ scale: heroScale, opacity: heroOpacity, filter: heroBlur }}
        >
          <div className="w-[85vw] h-[45vh] lg:h-[55vh] max-w-6xl bg-gradient-to-t from-gray-800 to-gray-600 rounded-t-[3rem] shadow-[0_-30px_120px_rgba(255,255,255,0.08)] border border-white/5 border-b-0 overflow-hidden relative group">
            
            {/* Device screen reflection effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 rotate-[-15deg] scale-[2] pointer-events-none z-30" />
            
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/50 to-transparent z-20 pointer-events-none"/>
            <div className="absolute inset-0 bg-black/40 z-10 transition-opacity duration-1000" />
            
            {home.image && (
              <img 
                src={home.image.url} 
                className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[2s] ease-out"
                alt="Hero backdrop"
              />
            )}
            
            {/* Bottom glow */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HorizontalScrollSection({ section, onImageClick }: { section: SectionData, onImageClick: (img: StoredImage) => void, key?: import('react').Key }) {
  const targetRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);

  const { scrollYProgress } = useScroll({ 
    target: targetRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const updateRange = () => {
      if (trackRef.current) {
        // Measure the distance we actually need to scroll to align the right edge of the track with the right edge of the window
        const range = trackRef.current.scrollWidth - window.innerWidth;
        setScrollRange(Math.max(0, range));
      }
    };
    
    updateRange();
    const timer = setTimeout(updateRange, 150);
    window.addEventListener("resize", updateRange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateRange);
    };
  }, [section.images]);

  // Use a static, estimated height so it doesn't jump on mount.
  // We assume roughly 80vw per extra image to be safe.
  const estimatedScrollVw = section.images.length > 1 ? (section.images.length - 1) * 80 : 0;
  const sectionHeight = section.images.length > 0 ? `calc(100vh + ${estimatedScrollVw}vw)` : '100vh';
  
  // Transform scroll progress purely in JS to avoid CSS interpolation bugs, wrapped in a function to stay fresh if needed
  const x = useTransform(scrollYProgress, (pos) => pos * -scrollRange);
  
  // Parallax effect for section background based on its own scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section id={`section-${section.id}`} ref={targetRef} className="relative bg-[#050505] border-t border-white/5" style={{ height: sectionHeight }}>
      
      {/* Parallax Background Gradient */}
      <motion.div 
        className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#db0011]/10 via-[#0a0000]/5 to-transparent pointer-events-none"
        style={{ y: bgY }}
      />

      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden w-full">
        
        <div className="container mx-auto px-6 mb-16 relative z-20">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-20%" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight whitespace-pre-wrap bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="mt-6 text-xl md:text-3xl font-medium text-white/50 max-w-3xl whitespace-pre-wrap leading-relaxed">
                {section.subtitle}
              </p>
            )}
          </motion.div>
        </div>

        {section.images.length > 0 ? (
          <motion.div 
            ref={trackRef}
            style={{ x }} 
            className="flex gap-[5vw] px-[10vw] items-center w-max"
          >
            {section.images.map((img, index) => {
              // Add a slight stagger effect based on index to the initial reveal
              return (
                <motion.div 
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                  onClick={() => onImageClick(img)}
                  className="w-[80vw] md:w-[65vw] lg:w-[55vw] shrink-0 aspect-[16/10] relative rounded-3xl overflow-hidden group border border-white/5 shadow-2xl cursor-pointer"
                >
                  <img 
                    src={img.url} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                    alt={img.caption || 'Section image'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 pointer-events-none transition-opacity duration-700 group-hover:opacity-100" />
                  
                  {/* Subtle inner glow */}
                  <div className="absolute inset-0 rounded-3xl border border-white/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" />
                  
                  {/* Fullscreen icon */}
                  <div className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-white hover:bg-red-600">
                    <Maximize2 className="w-5 h-5" />
                  </div>

                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 pointer-events-none transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                      <p className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {img.caption}
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="px-[10vw] text-white/30 text-xl font-medium">No images added to this section.</div>
        )}
      </div>
    </section>
  );
}

function GridParallaxSection({ ending, onImageClick }: { ending: any, onImageClick: (img: StoredImage) => void }) {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Intensify parallax ranges
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, -200]);

  // Enhanced opacity/blur tied to scroll
  const gridOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const gridScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  let displayImages = ending.images;
  if (displayImages.length > 0 && displayImages.length < 6) {
    displayImages = [...displayImages, ...displayImages, ...displayImages];
  }

  return (
    <section id="ending" ref={targetRef} className="py-48 md:py-80 relative bg-[#050505] overflow-hidden border-t border-[#db0011]/20">
      <div className="container mx-auto px-6 mb-32 relative z-30 flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-20%" }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
           className="flex flex-col items-center"
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-center max-w-4xl leading-[1.05] whitespace-pre-wrap bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            {ending.title}
          </h2>
          {ending.subtitle && (
            <p className="mt-8 text-xl md:text-3xl font-medium text-[#db0011]/80 text-center max-w-2xl whitespace-pre-wrap leading-relaxed">
              {ending.subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {displayImages.length > 0 && (
        <motion.div 
          style={{ opacity: gridOpacity, scale: gridScale }}
          className="relative max-w-[1600px] mx-auto px-4 flex justify-center gap-6 md:gap-10 h-[100vh] overflow-hidden"
        >
          
          <motion.div style={{ y: y1 }} className="flex flex-col gap-6 md:gap-10 w-1/3 mt-32">
            {displayImages.map((img: any, i: number) => i % 3 === 0 && (
              <div key={i} onClick={() => onImageClick(img)} className="relative group cursor-pointer rounded-3xl overflow-hidden aspect-[3/4] bg-[#0a0a0a] border border-white border-opacity-5 hover:border-[#db0011]/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(219,0,17,0.2)]">
                <img src={img.url} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105 filter grayscale-[50%] group-hover:grayscale-0" alt="" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
              </div>
            ))}
          </motion.div>

          <motion.div style={{ y: y2 }} className="flex flex-col gap-6 md:gap-10 w-1/3">
            {displayImages.map((img: any, i: number) => i % 3 === 1 && (
               <div key={i} onClick={() => onImageClick(img)} className="relative group cursor-pointer rounded-3xl overflow-hidden aspect-[3/4] bg-[#0a0a0a] border border-white border-opacity-5 hover:border-[#db0011]/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(219,0,17,0.2)]">
                <img src={img.url} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105 filter grayscale-[50%] group-hover:grayscale-0" alt="" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
              </div>
            ))}
          </motion.div>

          <motion.div style={{ y: y3 }} className="flex flex-col gap-6 md:gap-10 w-1/3 mt-64">
            {displayImages.map((img: any, i: number) => i % 3 === 2 && (
              <div key={i} onClick={() => onImageClick(img)} className="relative group cursor-pointer rounded-3xl overflow-hidden aspect-[3/4] bg-[#0a0a0a] border border-white border-opacity-5 hover:border-[#db0011]/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(219,0,17,0.2)]">
                <img src={img.url} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105 filter grayscale-[50%] group-hover:grayscale-0" alt="" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
              </div>
            ))}
          </motion.div>

        </motion.div>
      )}
      
      {/* Thick vignette gradients to blend grid smoothly */}
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-20" />
      <div className="absolute inset-x-0 top-0 h-[40vh] bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none z-20" />
      
      {/* Lateral vignettes */}
      <div className="absolute inset-y-0 left-0 w-[15vw] bg-gradient-to-r from-black to-transparent pointer-events-none z-20 hidden md:block" />
      <div className="absolute inset-y-0 right-0 w-[15vw] bg-gradient-to-l from-black to-transparent pointer-events-none z-20 hidden md:block" />
    </section>
  );
}
