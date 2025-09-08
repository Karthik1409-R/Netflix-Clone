'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

interface Show {
  id: number;
  outimage: string;
  video: string;
  certificate?: string;
  season?: string;
  quality?: string;
  genre1?: string;
  genre2?: string;
  genre3?: string;
}

export default function MoviesRow1() {
  const [shows, setShows] = useState<Show[]>([]);
  const [hoveredShow, setHoveredShow] = useState<Show | null>(null);
  const [hoverCardStyle, setHoverCardStyle] = useState<React.CSSProperties>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const showTimeout = useRef<NodeJS.Timeout | null>(null);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchShows = async () => {
      const { data, error } = await supabase.from('movies3').select('*');
      if (error) {
        console.error('Error fetching shows:', error);
      } else {
        setShows(data as Show[]);
      }
    };
    fetchShows();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const scrollAmount = 300;

    if (direction === 'right') {
      if (container.scrollLeft >= maxScrollLeft - 11) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    } else {
      if (container.scrollLeft <= 10) {
        container.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const handleMouseEnter = (
    event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
    show: Show
  ) => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);

    const target = event.currentTarget as HTMLDivElement;
    const rect = target.getBoundingClientRect();
    const containerRect = scrollRef.current?.getBoundingClientRect();

    if (!containerRect) return;

    const previewWidth = 335;
    const previewHeight = 320;

    // Center the hover card on the thumbnail
    let left = rect.left - containerRect.left + rect.width / 2 - previewWidth / 2;
    // Clamp left position to stay within container
    left = Math.max(0, Math.min(left, containerRect.width - previewWidth));

    const top = rect.top - containerRect.top - previewHeight - 10;

    showTimeout.current = setTimeout(() => {
      setHoverCardStyle({
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
      });
      setHoveredShow(show);
    }, 200);
  };

  const handleMouseLeave = () => {
    if (showTimeout.current) clearTimeout(showTimeout.current);
    hideTimeout.current = setTimeout(() => {
      setHoveredShow(null);
    }, 300);
  };

  return (
    <div className="w-full bg-black px-2 sm:px-4 py-4 sm:py-6 z-50 -mt-3 relative overflow-visible">
      <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium ml-2 sm:ml-4 md:ml-10 text-white mb-3 sm:mb-4">
       International TV Shows
      </h2>

      <div className="relative overflow-visible">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute cursor-pointer left-0 bg-black/20 hover:bg-black/30 py-6 sm:py-10 top-1/2 transform -translate-y-1/2 z-20"
        >
          <ChevronLeft size={40} className="sm:hidden text-white" />
          <ChevronLeft size={60} className="hidden sm:block text-white" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto px-6 sm:px-10 scrollbar-hide relative"
          style={{ overflowY: 'hidden' }}
        >
          {shows.map((show, index) => (
            <div
              key={show.id}
              onMouseEnter={(e) => handleMouseEnter(e, show)}
              onMouseLeave={handleMouseLeave}
              onTouchStart={(e) => handleMouseEnter(e, show)}
              onTouchEnd={handleMouseLeave}
              className="relative w-[65vw] max-w-[300px] h-[24vw] max-h-[140px] lg:w-[300px] lg:h-[140px] flex-shrink-0 cursor-pointer"
            >
              <img
                src={show.outimage}
                alt={`Show ${index}`}
                className="object-cover rounded-sm transition duration-300 ease-in-out w-full h-full"
              />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute cursor-pointer right-0 bg-black/20 hover:bg-black/30 py-6 sm:py-10 top-1/2 transform -translate-y-1/2 z-20"
        >
          <ChevronRight size={40} className="sm:hidden text-white" />
          <ChevronRight size={60} className="hidden sm:block text-white" />
        </button>

        {/* Hover Preview Card */}
        <AnimatePresence>
          {hoveredShow && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="absolute w-[90vw] max-w-[335px] h-[70vw] max-h-[320px] mt-24 sm:mt-40 bg-neutral-900 rounded-lg shadow-xl border border-gray-700"
              style={hoverCardStyle}
              onMouseEnter={() => hideTimeout.current && clearTimeout(hideTimeout.current)}
              onMouseLeave={handleMouseLeave}
            >
              <video
                src={hoveredShow.video}
                autoPlay
                loop
                playsInline
                muted
                className="w-full h-[40vw] max-h-[180px] object-cover rounded-t-lg"
              />

              <div className="flex space-x-6 sm:space-x-10 px-4 sm:px-10 mt-2">
                <button className="hover:scale-105 border bg-white rounded-full transition duration-200 w-10 h-10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" className="w-7 h-7">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>

                <button className="hover:scale-105 border border-white rounded-full transition duration-200 w-10 h-10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 23 23" className="w-7 h-7">
                    <path d="M9 16.17l-3.88-3.88L4 13.41 9 18.41 20 7.41 18.59 6l-9.59 9.59z" />
                  </svg>
                </button>

                <button className="hover:scale-105 border border-white rounded-full transition duration-200 w-10 h-10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-7 h-7 px-1">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                      2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 
                      4.5 2.09C13.09 3.81 14.76 3 
                      16.5 3 19.58 3 22 5.42 22 
                      8.5c0 3.78-3.4 6.86-8.55 
                      11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              <div className="space-y-2 px-4 sm:px-10 mt-4 text-white text-xs sm:text-sm">
                <div className="flex space-x-4 sm:space-x-6">
                  {hoveredShow.certificate && (
                    <span className="border border-gray-400 px-2 py-1">{hoveredShow.certificate}</span>
                  )}
                  {hoveredShow.season && <span>{hoveredShow.season}</span>}
                  {hoveredShow.quality && (
                    <span className="border border-gray-400 px-2 py-1">{hoveredShow.quality}</span>
                  )}
                </div>

                <div className="flex items-center mt-4 space-x-3 sm:space-x-4 text-white">
                  {hoveredShow.genre1 && <span className="text-[15px] sm:text-[17px]">{hoveredShow.genre1}</span>}
                  {hoveredShow.genre2 && (
                    <>
                      <img src="/assets/circle.jpg" alt="dot" className="w-[5px] sm:w-[6px] h-[5px] sm:h-[6px]" />
                      <span className="text-[15px] sm:text-[17px]">{hoveredShow.genre2}</span>
                    </>
                  )}
                  {hoveredShow.genre3 && (
                    <>
                      <img src="/assets/circle.jpg" alt="dot" className="w-[5px] sm:w-[6px] h-[5px] sm:h-[6px]" />
                      <span className="text-[15px] sm:text-[17px]">{hoveredShow.genre3}</span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

