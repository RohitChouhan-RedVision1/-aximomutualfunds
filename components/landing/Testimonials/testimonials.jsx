"use client"
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./testimonial.module.css"
import SectionHeading from "@/components/sectionheading";

const TestimonialSlider = ({ testimonials }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  function createMarkup(post) {
    return { __html: post };
  }

  return (
    <section className="max-w-screen-xl mx-auto py-[60px]">
      <SectionHeading title={"Testimonials"} description={"What Are Clients Says"} align="center" />
      <div className={`relative ${styles.mainBox} relative`}>
        <div className="absolute top-0 hidden md:block left-[45%] z-10 w-full md:w-1/2 ">
          <Image
            src="/left-quote.svg"
            alt="Person"
            width={300}
            height={300}
          />
        </div>
        <div className="absolute bottom-10 right-0 md:bottom-[20%] md:right-[5%]  pr-20 z-10 w-full md:w-1/2 text-center md:text-left p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-gray-800 italic" dangerouslySetInnerHTML={createMarkup(testimonials[index]?.content)} />
              <h3 className="text-sm md:text-xl font-bold text-[var(--rv-secondary)] mt-4">{testimonials[index]?.author}</h3>
              <p className="text-sm md:text-xl text-gray-600">{testimonials[index]?.designation}</p>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default TestimonialSlider;
