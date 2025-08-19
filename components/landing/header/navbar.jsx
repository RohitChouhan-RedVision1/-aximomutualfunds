"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./navbar.module.css"
import { servicesdata } from "@/data/commanData";
import { toolsdata } from "@/data/commanData";

const Navbar = ({ services }) => {
  const path = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [path]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 1);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  

  return (
    <nav  className={`fixed left-0 w-full z-50 ${isSticky? `${styles.fixedActive} shadow-lg top-0 transition-all duration-75 ease-in-out bg-white text-[var(--rv-black)]` 
  : "top-8 bg-transparent text-[var(--rv-white)]"}`}
    >
      <div className="max-w-screen-xl mx-auto ">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className={`flex items-center space-x-3 `}>
            <Image src="/logo.webp" alt="logo" className={`${styles.rvlogo}`}  width={250} height={80} />
          </Link>
          <div className="flex items-center gap-4 lg:gap-">
            <div className="hidden lg:flex items-center gap-x-9 font-semibold">
              <Link href="/" className="hover:text-[var(--rv-secondary)]">
                Home
              </Link>
              <Link href="/about-us" className="hover:text-[var(--rv-secondary)]">
                About Us
              </Link>
              <div className="relative group">
                <button className="flex items-center hover:text-[var(--rv-secondary)]">
                  Services
                  <svg
                    className="w-2.5 h-2.5 ml-2"
                    viewBox="0 0 10 6"
                    fill="none"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth="2"
                      d="m1 1 4 4 4-4"
                    />
                  </svg>
                </button>
                <div className="absolute left-0 hidden bg-[var(--rv-white)] text-[var(--rv-black)] rounded-lg shadow-lg group-hover:block w-48">
                  <ul className="py-2">
                  {servicesdata?.map((servicesditems, index) => (

                    <li key={index + 1}>
                      <Link href={`/services/${servicesditems?.slugUrl}`} className="block px-4 py-2 hover:bg-gray-300 hover:text-[var(--rv-secondary)]" >
                        {servicesditems?.title}
                      </Link>
                    </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative group">
                <button className="flex items-center hover:text-[var(--rv-secondary)]">
                  Tools
                  <svg
                    className="w-2.5 h-2.5 ml-2"
                    viewBox="0 0 10 6"
                    fill="none"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth="2"
                      d="m1 1 4 4 4-4"
                    />
                  </svg>
                </button>
                <div className="absolute left-0 hidden bg-[var(--rv-white)] text-[var(--rv-black)] rounded-lg shadow-lg group-hover:block mt-0 w-48">
                  <ul className="py-2">
                     {toolsdata?.map((toolsitems, index) => (
                      <li key={index + 1}>
                        <Link href={`${toolsitems?.link}`} className="block px-4 py-2 hover:bg-gray-300 hover:text-[var(--rv-secondary)]" >
                          {toolsitems?.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* <Link href="/blogs" className="hover:text-[var(--rv-secondary)]">
                Blogs
              </Link> */}
              <Link href="/contact-us" className="hover:text-[var(--rv-secondary)]">
                Contact Us
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <button
                className="lg:hidden p-2 rounded-lg text-[var(--rv-white)] focus:outline-none"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>

              {/* Desktop "Get In Touch" Button */}
            </div>

            <div className="hidden md:block lg:block">
              <Link href={'/login'} className={`${styles.theme_btn}`}>
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={`fixed top-0 left-0 w-64 h-full bg-[var(--rv-bg-white)] shadow-lg transform ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out lg:hidden`}>
          <button className="p-4 text-[var(--rv-primary)] hover:text-[var(--rv-secondary)]" onClick={() => setIsMobileMenuOpen(false)}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <ul className="text-[var(--rv-primary)] space-y-4 p-4">
            <li><Link href="/" className="block py-2 hover:text-[var(--rv-secondary)]">Home</Link></li>
            <li>
              <details className="group">
                <summary className="flex justify-between items-center py-2 hover:text-[var(--rv-secondary)] cursor-pointer">
                  Services
                  <svg className="w-4 h-4 group-open:rotate-90" viewBox="0 0 10 6">
                    <path stroke="currentColor" strokeWidth="2" d="m1 1 4 4 4-4" />
                  </svg>
                </summary>
                <ul className="pl-4">
                   {servicesdata?.map((servicesditems, index) => (

                    <li key={index + 1}>
                      <Link href={`/services/${servicesditems?.slugUrl}`} className="block py-2 hover:bg-gray-500" >
                        {servicesditems?.title}
                      </Link>
                    </li>
                    ))}
            
                </ul>
              </details>
            </li>
            <li>
              <details className="group">
                <summary className="flex justify-between items-center py-2 hover:text-[var(--rv-secondary)] cursor-pointer">
                  Tools
                  <svg className="w-4 h-4 group-open:rotate-90" viewBox="0 0 10 6">
                    <path stroke="currentColor" strokeWidth="2" d="m1 1 4 4 4-4" />
                  </svg>
                </summary>
                <ul className="pl-4">

                  {toolsdata?.map((toolsitems, index) => (
                      <li key={index + 1}>
                        <Link href={`${toolsitems?.link}`} className="block py-2 hover:bg-gray-500" >
                          {toolsitems?.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </details>
            </li>
            <li><Link href="/blogs" className="block py-2 hover:text-[var(--rv-secondary)]">Blogs</Link></li>
            <li><Link href="/about-us" className="block py-2 hover:text-[var(--rv-secondary)]">About Us</Link></li>
            <li><Link href="/contact-us" className="block py-2 hover:text-[var(--rv-secondary)]">Contact Us</Link></li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
