"use client"
import React, { useState } from "react";
import styles from "./banner.module.css";
import { CiPlay1 } from "react-icons/ci";
import { IoClose } from "react-icons/io5";

const Banner = ({ siteData }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  console.log(siteData)
  return (
    <section className={`${styles.banner_main}`}>
      <div className="max-w-screen-xl mx-auto">
        <div className={`${styles.banner_section_hm_15}`}>
          <div className={`${styles.auto_container}`}>
            <div className="row">
              <div className="">
                <div className={`${styles.title_all_box} text-center light_color mt-5`}>
                  <div className={`${styles.title_sections} text-white`}>
                    <h3 className={`${styles.before_title}`}>
                      Where Your Money Meets Opportunity
                    </h3>
                    <h1 className="text-[var(--rv-secondary)]">
                      Investments Made Simple
                    </h1>
                    <p className="text-base leading-7 py-0 pb-2.5">
                      We Believe in Your Financial Goals - Bringing Dreams to Life, Every Step of the Way.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Video Section */}
          <div className={`${styles.medium_container}`}>
            <div className={`${styles.image} bg_op_1`}>
              <div className="video_btn_all">
                <div className={`${styles.video_box}`}>
                  <button onClick={() => setIsVideoOpen(true)} className="lightbox-image">
                    <div className="relative  left-[17px] text-[45px] cursor-pointer">
                      <CiPlay1 className="Ciplay" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* Video Popup with Overlay */}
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
                  src="https://www.youtube.com/embed/36Rb9WA3d5o?si=5_T3CToRzlthr9Ua"
                  title="YouTube Video"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Banner;
