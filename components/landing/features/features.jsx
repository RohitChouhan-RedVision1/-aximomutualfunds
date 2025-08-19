"use client";
import React, { useState } from "react";
import styles from "./features.module.css";
import Link from "next/link";

const tabsData = [
  {
    title: "01. Focused on Wealth Creation",
    image: "/images/whyus/focused-on-wealth-creation.webp",
    heading: "Focused on Wealth Creation",
    description:
      "Our core mission is helping individuals and families grow wealth through smart and consistent investment strategies.",
  },
  {
    title: "02. Deep Market Understanding",
    image: "/images/whyus/deep-market-understanding.webp",
    heading: "Deep Market Understanding",
    description:
      "We analyze market trends thoroughly to offer well-informed and timely investment decisions for our clients.",
  },
  {
    title: "03. Strong Leadership Team",
    image: "/images/whyus/strong-leadership-team.webp",
    heading: "Strong Leadership Team",
    description:
      "Led by experienced professionals committed to delivering performance, integrity, and long-term investor success.",
  },
  {
    title: "04. Diversified Investment Approach",
    image: "/images/whyus/diversified-investment-approach.webp",
    heading: "Diversified Investment Approach",
    description:
      "Backed by a strong track record, we have helped thousands of investors achieve their financial dreams with secure and profitable mutual fund investments.",
  },
  {
    title: "05. 100% Transparency",
    image: "/images/whyus/100-transparency.webp",
    heading: "100% Transparency",
    description:
      "Clear processes and open communication ensure you always know where and how your money is invested.",
  },
];

const Features = ({ siteData }) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className="max-w-screen-xl mx-auto pt-[60px] px-4 lg:px-1">
      <section className="tab-section">
        <div className="">
          <div className="flex flex-col lg:flex-row relative ">
            {/* Tabs Navigation */}
            <div className={styles.tabsHeader}>
              <ul>
                {tabsData.map((tab, index) => (
                  <li key={index}>
                    <p
                      className={`cursor-pointer px-4 py-2 border-b-2 border-black transition-colors duration-300 ${activeTab === index
                        ? "active text-[var(--rv-secondary)]"
                        : ""
                        }`}
                      onClick={() => setActiveTab(index)}
                    >
                      {tab.title}
                    </p>
                  </li>
                ))}
              </ul>
              <div className={styles.tollFree}>
                <Link href={`tel:+91${siteData?.mobile}`}>
                  <i className="icon-phone-call" /> Call For Enquiry
                </Link>
              </div>
            </div>

            <div className={styles.sTabWrapper}>
              {tabsData?.map((tab, index) =>
                activeTab === index && (
                  <div
                    key={index}
                    className={styles.tabContent}
                    style={{ backgroundImage: `url(${tab?.image})` }}
                  >
                    <div className={styles.contentImage}>
                      <h6>Why Choose Us</h6>
                      <h3>{tab?.heading}</h3>
                      <p className="text">{tab?.description}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
