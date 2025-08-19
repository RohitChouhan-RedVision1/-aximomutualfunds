import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/sectionheading";
import { servicesdata } from "@/data/commanData";

const Service = ({ services }) => {
  return (
    <div className="bg-[var(--rv-forth)]">
      <div className="max-w-screen-xl mx-auto lg:px-1 px-3 py-[60px]">
          <SectionHeading title={"Services"} description={"Service We Offer"} align="center" varient="dark" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 mt-5">
             {servicesdata?.map((servicesditems, index) => (
              <div key={index} className="h-[400px] relative rounded-lg overflow-hidden group">
                <div className="relative overflow-hidden ">
                  <img src={`${servicesditems.iconeImg}`} alt={servicesditems.title} className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-300" />
                  <Link href={`/services/${servicesditems.slugUrl}`} className="absolute inset-0 flex items-center justify-center bg-[#033d4991] bg-opacity-20 opacity-0 group-hover:opacity-100 transition duration-300">
                    <span className="text-white text-2xl">+</span>
                  </Link>
                </div>
                <div className="p-4 absolute bottom-10 bg-white shadow-lg h-40 w-80 rounded-tr-2xl border-b-2xl">
                  <h5 className="font-bold text-[var(--rv-primary)] line-clamp-1">
                    {servicesditems.title}
                  </h5>
                  <p className="text-[var(--rv-primary)] text-sm  line-clamp-3">{servicesditems.shortDescription}</p>
                  <Link href={`/services/${servicesditems.slugUrl}`} className="text-[var(--rv-primary)] mt-2 inline-block hover:text-[var(--rv-secondary)]">Read More →</Link>
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default Service;
