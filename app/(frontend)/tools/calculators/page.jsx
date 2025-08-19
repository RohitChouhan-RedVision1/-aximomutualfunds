"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { calculators, performance } from "@/data/calculators";
import Banner from "@/components/section-banner/banner";


export default function Page() {
  const [activeTab, setActiveTab] = useState("mf");

 


  return (
    <div className="">
    
      <Banner title={"Financial Calculators"} />
      <div className="max-w-screen-xl mx-auto py-[30px] lg:py-[60px]">
        <div className="">
          <div className="mx-auto">
            <div className="flex justify-center mb-14">
              <div className="inline-flex border border-[var(--rv-primary)] rounded-full shadow-inner">
                <Button
                  onClick={() => setActiveTab("mf")}
                  className={`px-10 md:px-20 py-4 text-lg font-medium border border-[var(--rv-primary)] rounded-l-full transition-all duration-300
          ${activeTab === "mf"
                      ? "bg-[var(--rv-primary)] text-white"
                      : "bg-[var(--rv-secondary)] text-white hover:bg-[var(--rv-primary)]"}`}
                >
                  MF CALCULATOR
                </Button>
               
                <Button
                  onClick={() => setActiveTab("performance")}
                  className={`px-10 md:px-20 py-4 text-lg font-medium border border-[var(--rv-primary)] rounded-r-full transition-all duration-300
          ${activeTab === "performance"
                      ? "bg-[var(--rv-primary)] text-white"
                      : "bg-[var(--rv-secondary)] text-white hover:bg-[var(--rv-primary)]"}`}
                >
                  PERFORMANCE CALCULATOR
                </Button>
              </div>
            </div>

            {/* Conditional rendering */}
            {activeTab === "mf" && (
              <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5">
                {calculators.map((item, index) => (
                  <Link href={item?.route} key={index}>
                    <div className="px-2 bg-[var(--rv-primary)] h-14 flex gap-4 rounded items-center shadow-md group">
                      <Image src={item?.image} alt="" width={20} height={20} />
                      <p className="font-bold text-white text-md group-hover:text-[#F3F3E0]">
                        {item?.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

           

            {activeTab === "performance" && (
              <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5">
                {performance.map((item, index) => (
                  <Link href={item.link} key={index}>
                    <div className="px-2 bg-[var(--rv-primary)] h-14 flex gap-4 items-center rounded-md shadow-md group">
                      <Image src={item?.image} alt="" width={20} height={20} />
                      <p className="font-bold text-white text-md group-hover:text-[#F3F3E0]">
                        {item?.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>


        </div>
      </div>
    </div>
  );
}
