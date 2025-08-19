"use client";
import React, { useEffect, useState } from "react";
import styles from "./footer.module.css";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Image from "next/image";
import { servicesdata } from "@/data/commanData";

const Footer = ({ services, siteData, socialMedia, arnData }) => {
  const quicklinks = [
    {
      title: "About Us",
      link: "/about-us"
    },
    {
      title: "Contact Us",
      link: "/contact-us"
    },
    {
      title: "Fund Performance",
      link: "/performance/fund-performance"
    },
    {
      title: "Financial Calculator",
      link: "/tools/calculators"
    },
    {
      title: "Financial Health",
      link: "/tools/financial-health"
    },
    {
      title: "Privacy Policy",
      link: "/privacy-policy"
    },
    {
      title: "Commission Disclosures",
      link: "/commission-disclosures"
    },
  ]
  const [usefulLink, setUsefulLink] = useState([]);
  const fetchLinks = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_DATA_API}/api/open-apis/useful-links?apikey=${process.env.NEXT_PUBLIC_API_KEY}`);
    if (res.ok) {
      const data = await res.json();
      setUsefulLink(data)
    }
  };
  const iconMap = {
    Facebook: <FaFacebookF className="text-[var(--rv-primary)]" />,
    Instagram: <FaInstagram className="text-[var(--rv-primary)]" />,
    Youtube: <FaYoutube className="text-[var(--rv-primary)]" />,
    Linkedln: <FaLinkedin className="text-[var(--rv-primary)]" />,
    Twitter: <FaXTwitter className="text-[var(--rv-primary)]" />
  };
  useEffect(() => { fetchLinks(); }, []);
  return (
    <div className="shadow-indigo-900 border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-1">
        <div className={`${styles.footer_area} relative`} id="footer_contents">
          <div className="md:pt-[90px] md:pd-[50px]">
            <div className={`${styles.large_container}`}>
              <div className="flex flex-wrap justify-between">
                <div className="col-lg-2 col-md-4 col-sm-12">
                  <div className="relative pb-7 style_one">
                    <div className={`${styles.fo_wid_title} font-bold`}>
                      <h5 className="text-[var(--heading-dark)] mb-4 ">
                        Services
                      </h5>
                    </div>
                  </div>
                  <div className="relative mb-[30px]">
                    <div className="reletive">
                      <ul>
                         {servicesdata?.map((servicesditems, index) => (
                          <li key={index} className="mb-1.5">
                            <Link
                              href={`/services/${servicesditems?.slugUrl}`}
                              className="hover:text-[var(--rv-secondary)]"
                            >
                              {servicesditems?.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-lg-2 col-md-4 col-sm-12">
                  <div className="relative pb-7 wid_tit style_one">
                    <div className={`${styles.fo_wid_title} font-bold`}>
                      <h5 className="text-[var(--heading-dark)] mb-4 ">
                        Usefull Links
                      </h5>
                    </div>
                  </div>
                  <div className="relative mb-[30px] text-gray-800">
                    <div className="reletive">
                      <ul>
                        {usefulLink?.map((sub, index) => (
                          <li key={index}><Link href={sub?.link} target="_blank">{sub?.title}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-lg-2 col-md-4 col-sm-12">
                  <div className="relative pb-7 wid_tit style_one">
                    <div className={`${styles.fo_wid_title} font-bold`}>
                      <h5 className="text-[var(--heading-dark)] mb-4">
                        Quick Links
                      </h5>
                    </div>
                  </div>
                  <div className="relative mb-[30px]">
                    <div className="reletive">
                      <ul>
                        {quicklinks?.map((sub, index) => (
                          <li key={index} className="mb-2">
                            <Link href={sub?.link}  >{sub?.title}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 col-md-6 col-sm-12">
                  <div className="relative pb-7 wid_tit style_one">
                    <div className={`${styles.fo_wid_title} font-bold`}>
                      <h5 className="font-bold text-[var(--heading-dark)] mb-4 ">
                        Contact Through
                      </h5>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="get_intouch_inrfo">
                      <div className="relative">
                        <div className="relative mb-[20px]">
                          <h6 className="text-[var(--heading-dark)] text-[18px] mb-[6px]">
                            {" "}
                            Location
                          </h6>
                          <p className="text-[16px] text-gray-800 max-w-52">
                            {siteData?.address}
                          </p>
                        </div>
                        <div className="bottom relative">
                          <h5 className="text-[var(--heading-dark)] mb-[6px]">
                            {" "}
                            Contact
                          </h5>
                          <div className="con_content relative m-1.5 flex gap-4">
                            <h6 className="text-[16px] text-[#4a4e56]">Phone</h6>
                            <Link href={`tel:${siteData?.mobile}`} className="text-[16px] text-[#4a4e56]">
                              {" "}
                                {siteData?.mobile}
                            </Link>
                          </div>
                          <div className="con_content relative m-1.5 flex gap-4">
                            <h6 className="text-[16px] text-[#4a4e56]">Mail Us</h6>
                            <Link href={`mailto:${siteData?.email}`} className="text-[16px] text-[#4a4e56]">
                              {" "}
                              {siteData?.email}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-7">
            <div className="">
              <div className="py-3 md:px-1 px-4 text-gray-800 space-y-3">
                <p className="lg:text-center text-start">{siteData?.websiteName} is an AMFI Registered Mutual Fund Distributor.</p>
                <p className="lg:text-center text-start">
                  Disclaimer: Mutual Fund investments are subject to market risks, read all scheme related documents carefully. The NAVs of the schemes may go up or down depending upon the factors and forces affecting the securities market including the fluctuations in the interest rates. The past performance of the mutual funds is not necessarily indicative of future performance of the schemes. The Mutual Fund is not guaranteeing or assuring any dividend under any of the schemes and the same is subject to the availability and adequacy distributable surplus.
                </p>
                <p className="lg:text-center text-start">
                  {siteData?.websiteName} makes no warranties or representations, express or implied, on products offered through the platform of {siteData?.websiteName}. It accepts no liability for any damages or losses, however, caused, in connection with the use of, or on the reliance of its product or related services. Terms and conditions of the website are applicable. Investments in Securities markets are subject to market risks, read all the related documents carefully before investing.
                </p>
              </div>
              <div className="flex justify-center items-center">
                <div className="">
                  <Image src={"/images/amfi-logo.jpg"} width={100} height={500} alt="amfi" className="rounded" />
                </div>
                <div className={styles.footerContactBox}>
                  <div className="flex items-center gap-3">
                    <h6>ARN</h6>
                    <h6>{arnData[0]?.arn}</h6>
                  </div>
                  <div className="flex items-center gap-3">
                    <h6>EUIN</h6>
                    <h6>{arnData[0]?.euins[0]?.euin}</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-copyright border-t-1 border-[#ddd] mt-5 pt-10 pb-10">
            <div className={`${styles.large_container} mb-[20px]`}>
              <div className="flex flex-wrap items-center justify-between">
                <div className="col-lg-2 col-md-12">
                  <div className="footer_logo">
                    <Link href="/" className="logo navbar-brand">
                      <img
                        decoding="async"
                        src="/logo.png"
                        alt="logo"
                        className="logo_default"
                      />
                    </Link>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12">
                  <div>
                    Designed & Developed by
                    <Link target="_blank" href="https://www.redvisiontechnologies.com/">
                      {' '}REDVision Global Technologies
                    </Link>{" "}
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 text-md-end">
                  <div className="social_media_v_one color_white">
                    <ul className="flex gap-5">
                      {socialMedia
                        .filter((link) => !link.isHidden)
                        .map((link, index) => (
                          <Link key={index} target="_blank" href={link.url}>

                            <div
                              className={`text-2xl font-semibold uppercase w-9 h-9 border bg-white rounded-full flex items-center justify-center `}
                            >
                              {iconMap[link.title] || <FaXTwitter className="text-[var(--rv-primary)]" />}
                            </div>
                          </Link>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
