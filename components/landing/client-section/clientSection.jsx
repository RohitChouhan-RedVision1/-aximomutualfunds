"use client"
import React, { useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"; // Assuming this is where the Embla components are
import Autoplay from "embla-carousel-autoplay";

const ClientSection = () => {
  const [emblaApi, setEmblaApi] = useState(null);

  return (
    <section className="client-section py-20">
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-12">
            <Carousel
              opts={{
                loop: true,  // Infinite loop
                speed: 1000, // Slide speed
                axis: "x",   // Horizontal slides
              }}
              plugins={[Autoplay({ delay: 6000, stopOnInteraction: false })]} // Autoplay every 6 seconds
              setApi={setEmblaApi}
            >
              <CarouselContent>
                <CarouselItem>
                  <div className="image text-center">
                    <img
                      decoding="async"
                      src="assets/images/logo-6.jpg"
                      alt="clients-logo"
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="image text-center">
                    <img
                      decoding="async"
                      src="assets/images/logo-7.jpg"
                      alt="clients-logo"
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="image text-center">
                    <img
                      decoding="async"
                      src="assets/images/logo-4.jpg"
                      alt="clients-logo"
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="image text-center">
                    <img
                      decoding="async"
                      src="assets/images/logo-3.jpg"
                      alt="clients-logo"
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="image text-center">
                    <img
                      decoding="async"
                      src="assets/images/logo-2.jpg"
                      alt="clients-logo"
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSection;
