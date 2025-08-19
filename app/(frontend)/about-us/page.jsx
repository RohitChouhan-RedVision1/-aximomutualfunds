"use client";
import AboutSection from "@/components/landing/about-us/aboutus";
import Image from "next/image";

import styles from "./about.module.css";
import Link from "next/link";
import { FaRegCheckCircle } from "react-icons/fa";
import Banner from "@/components/section-banner/banner";

export default function AboutUs() {
  const approachData = [
    {
      title: "Our Mission",
      icon: "/images/icon-our-mission.svg",
      image: "/images/mission.webp",
      altIcon: "Our Mission Icon",
      altImage: "Mission Image",
      description:
        "Our mission is to provide accessible and personalized financial services, empowering individuals across India to achieve financial success. We are dedicated to offering expert guidance, making financial services available to all, and ensuring every Indian can turn their financial aspirations into reality.",
    },
    {
      title: "Our Vision",
      icon: "/images/icon-our-vision.svg",
      image: "/images/vision.webp",
      altIcon: "Our Vision Icon",
      altImage: "Vision Image",
      description:
        "Our vision is to become the leading force in shaping a financially secure and prosperous India. We aim to set new standards in the financial industry and be the go-to partner for those seeking financial stability, growth, and success, contributing to a brighter future for our clients and the nation as a whole.",
    },
    {
      title: "Our Core Values",
      icon: "/images/icon-our-value.svg",
      image: "/images/values.webp",
      altIcon: "Our Value Icon",
      altImage: "Values Image",
      description:
        "Our core values include accessibility, empathy, trust, innovation, excellence, collaboration, and social responsibility. We are committed to making financial services accessible to all, understanding our client’s unique needs, building trust through integrity, driving innovation, and striving for excellence.",
    },
  ];
  return (
    <section>
      <Banner title="About Us" />
      <AboutSection />
      <div className={styles.aboutSection}>
        <div className="max-w-screen-xl mx-auto ">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-x-5">
            {approachData.map((item, index) => (
              <div key={index}>
                <div className={styles.missionVissionItem}>
                  <div className={styles.missionVissionHeader}>
                    <div className={styles.iconBox}>
                      <Image
                        src={item.icon}
                        alt={item.altIcon}
                        layout="responsive"
                        width={64}
                        height={64}
                      />
                    </div>
                    <div className={styles.missionVissionContent}>
                      <h3 className="">{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                  <div className={styles.missionVissionImage}>
                    <figure className="image-anime">
                      <Image
                        src={item.image}
                        alt={item.altImage}
                        layout="responsive"
                        width={300}
                        height={200}
                      />
                    </figure>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
