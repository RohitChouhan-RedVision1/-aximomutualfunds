"use client"
import React, { useState } from "react";
import styles from "./aboutus.module.css";
import { CiPlay1 } from "react-icons/ci";
import Image from "next/image";
import { GrLineChart } from "react-icons/gr";
import { GiCrossbow } from "react-icons/gi";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IoClose } from "react-icons/io5";
import SectionHeading from "@/components/sectionheading";
const Aboutus = ({ siteData }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  return (
    <div className="max-w-screen-xl lg:px-1 px-3 mx-auto py-20">
      <section className="about-section">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap">
            <div className=" relative w-full h-[400] md:h-[450] xl:w-1/2 lg:w-full md:w-full mb-10 xl:mb-0 bg-[url('/images/about-us.webp')] bg-cover bg-center rounded-lg">

              <div className="absolute w-[85%] bottom-[-24] left-10 lg:left-10 bg-white p-4 shadow-lg items-center text-center rounded-xl">
                <h3 className="font-bold">25+ Years Of Experience</h3>
              </div>
            </div>
            <div className="w-full xl:w-1/2 lg:w-10/12 md:w-full pl-10">
              <div className="mb-6">
                <SectionHeading title={"About us"} description={"Who We Are"} />
                <p className="text-gray-600 text-justify">
                 Vijay Paul, Founder Of Aximo Mf Investment & Distribution Pvt Ltd. To Build Your Holistic Financial Portfolio By Keeping Our Promise ' Building Better Future '.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <div className="flex items-start">
                  <span className="icon-line-chart text-3xl" />
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GrLineChart size={25} className="text-[var(--rv-secondary)]" />
                      <h5 className="font-semibold">Our Mission</h5>
                    </div>
                    <p className="text-gray-600 line-clamp-5 text-justify">
                      Our mission is to provide accessible and personalized financial services, empowering individuals across India to achieve financial success. We are dedicated to offering expert guidance, making financial services available to all, and ensuring every Indian can turn their financial aspirations into reality.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="icon-bow-and-arrow text-3xl" />
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GiCrossbow size={25} className="text-[var(--rv-secondary)]" />
                      <h5 className="font-semibold">Our Vision</h5>
                    </div>
                    <p className="text-gray-600 line-clamp-5">
                      Our vision is to become the leading force in shaping a financially secure and prosperous India. We aim to set new standards in the financial industry and be the go-to partner for those seeking financial stability, growth, and success, contributing to a brighter future for our clients and the nation as a whole.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href="/about-us"
                  className="btn btn-primary"
                >
                  About Us
                </Link>

              </div>
            </div>
          </div>
          {isVideoOpen && (
            <div className="fixed inset-0 bg-[#021a1ed4] bg-opacity-70 flex items-center justify-center z-50">
              <div className="relative w-full max-w-4xl">
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="absolute top-10 right-4 bg-white text-black p-2 rounded-full text-xl hover:bg-gray-200"
                >
                  <IoClose />
                </button>
                <iframe
                  width="100%"
                  height="500px"
                  src="https://www.youtube.com/embed/vU1l1TB7GzI?si=odvZ3LcblokDf1j0"
                  title="YouTube Video"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
