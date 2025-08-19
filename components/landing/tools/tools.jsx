import React from "react";

import styles from "./tools.module.css"
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/sectionheading";

const Tools = () => {
  const toolsLeft = [
    {
      title: "Fund Performance",
      icon: "/tools/file.svg",
      link: "/performance/fund-performance",
      description: "Track the historical and current performance of mutual funds and make informed investment decisions.",
    },
    {
      title: "Financial Calculator",
      icon: "/tools/profit.svg",
      link: "/tools/calculators",
      description: "Use calculators to estimate returns, plan SIPs, retirement, education goals and more.",
    },
    {
      title: "Financial Health",
      icon: "/tools/financial-health.svg",
      link: "/tools/financial-health",
      description: "Assess your financial well-being and understand areas that may need improvement.",
    },
  ];

  const toolsRight = [
    {
      title: "Financial News",
      icon: "/tools/risk.svg",
      link: "/news",
      description: "Stay updated with the latest market trends, economic news, and investment updates.",
    },
    {
      title: "Pay Premium Online",
      icon: "/tools/premium.svg",
      link: "/tools/pay-premium-online", // fixed .svg error
      description: "Easily pay your insurance premiums online through secure and hassle-free options.",
    },
    {
      title: "Useful Links",
      icon: "/tools/link.svg",
      link: "/tools/useful-links", // fixed .svg error
      description: "Access a collection of useful websites and government portals relevant to financial planning.",
    },
  ];


  return (
    <div className="max-w-screen-xl mx-auto lg:px-1 px-3 py-[60px]">
      <section className="process-section">
        <SectionHeading title="Tools" description={"Our Financial Tools"} align="center" />
        <div className="grid lg:grid-cols-3 items-center gap-1">
          <div className="px-4">
            {toolsLeft.map((tool, index) => (
              <div key={index}>
                <div className={`${styles.process_box} style_three dark_color relative`}>
                  <div className={styles.process_box_outer_three}>
                    <div className={styles.icon}>
                      <div className="img">
                        <Image
                          src={tool.icon}
                          width={60}
                          height={60}
                          className="img-fluid svg_image"
                          alt="icon"
                        />
                      </div>
                    </div>
                    <div className="content_box">
                      <h2>
                        <Link href={tool.link} rel="nofollow">
                          {tool.title}
                        </Link>
                      </h2>
                      <p className="line-clamp-2">
                        Our Financial Solutions offer tailored strategies to meet your unique goals, focusing on growth and risk management.
                      </p>
                    </div>
                  </div>
                </div>
                <div className={styles.divider_1} />
              </div>
            ))}
          </div>
          <div className="px-4">
            <div className={`${styles.image_boxes}`}>
              <Image
                src="/images/financial-tools.webp"
                className="background_image"
                alt="image"
                width={800}
                height={400}
              />
            </div>
          </div>
          <div className="px-4">
            {toolsRight.map((tool, index) => (
              <div key={index}>
                <div className={`${styles.process_box} style_three dark_color relative`}>
                  <div className={styles.process_box_outer_three}>
                    <div className={`${styles.icon}`}>
                      <div className="img flex flex-row justify-items-start md:justify-end">
                        <Image
                          src={tool.icon}
                          width={60}
                          height={60}
                          className="img-fluid svg_image"
                          alt="icon"
                        />
                      </div>
                    </div>
                    <div className="content_box text-start md:text-end">
                      <h2>
                        <Link href={tool.link} rel="nofollow">
                          {tool.title}
                        </Link>
                      </h2>
                      <p className="line-clamp-2">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className={styles.divider_1} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
