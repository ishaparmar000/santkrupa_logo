"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductImageCarouselProps {
  image: string;
  images?: string[];
  alt: string;
  imageClassName?: string;
  dotsPositionClassName?: string;
}

/**
 * Lightweight image carousel that renders only the active slide
 * so additional angles load on demand without heavy widget overhead.
 */
export default function ProductImageCarousel({
  image,
  images,
  alt,
  imageClassName = "object-cover object-center",
  dotsPositionClassName = "bottom-4 left-1/2 -translate-x-1/2",
}: ProductImageCarouselProps) {
  const imageList = images && images.length > 0 ? images : [image];
  const hasMultiple = imageList.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [image, images]);

  const safeIndex = activeIndex < imageList.length ? activeIndex : 0;

  const showPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  const showNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % imageList.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasMultiple) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        showPrev();
      } else {
        showNext();
      }
    }
  };

  return (
    <div
      className="relative w-full h-full"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Image
        src={imageList[safeIndex]}
        alt={hasMultiple ? `${alt} - view ${safeIndex + 1}` : alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        loading="lazy"
        decoding="async"
        className={imageClassName}
      />

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={showPrev}
            aria-label={`Previous angle of ${alt}`}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#1A1816] shadow-md flex items-center justify-center transition-opacity opacity-85 hover:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label={`Next angle of ${alt}`}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#1A1816] shadow-md flex items-center justify-center transition-opacity opacity-85 hover:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div
            className={`absolute z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-sm ${dotsPositionClassName}`}
            onClick={(e) => e.stopPropagation()}
          >
            {imageList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                aria-label={`View angle ${idx + 1} of ${alt}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === safeIndex
                    ? "w-4 bg-gold-400"
                    : "w-1.5 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
