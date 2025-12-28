import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { CAROUSEL_IMAGES } from "@/lib/constants";

export function EventCarousel() {
  return (
    <div className="w-full relative">
      <Carousel
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {CAROUSEL_IMAGES.map((item) => (
            <CarouselItem key={item.id}>
              <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                  style={{ backgroundImage: `url(${item.url})` }}
                />
                <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                  <h2 className="font-serif text-4xl md:text-6xl font-bold mb-4 animate-in slide-in-from-bottom-5 fade-in duration-700">
                    {item.title}
                  </h2>
                  <p className="text-lg md:text-xl font-light max-w-2xl animate-in slide-in-from-bottom-5 fade-in duration-700 delay-150">
                    {item.description}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-white/10 hover:bg-white/20 border-white/20 text-white" />
        <CarouselNext className="right-4 bg-white/10 hover:bg-white/20 border-white/20 text-white" />
      </Carousel>
    </div>
  );
}
