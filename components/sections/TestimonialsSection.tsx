"use client";

import { useState } from "react";
import Image from "next/image";
import { TESTIMONIALS_DATA } from "@/data/landingData";

export default function TestimonialsSection() {
  const [activePage, setActivePage] = useState<number>(0);

  // Display 2 testimonials per page
  const itemsPerPage = 2;
  const totalPages = Math.ceil(TESTIMONIALS_DATA.length / itemsPerPage);

  const currentItems = TESTIMONIALS_DATA.slice(
    activePage * itemsPerPage,
    activePage * itemsPerPage + itemsPerPage
  );

  return (
    <section id="testimonials" className="testimonials w-full mt-16 sm:mt-20 flex flex-col items-center py-8">
      <div className="text-center mb-10 mx-2">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
          Testimonials from <span className="text-universal">Our Partners</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3">
          What <span className="text-universal">Our Clients</span> Are Saying
        </p>
      </div>

      <div className="w-full max-w-6xl px-4">
        {/* Testimonial Cards (2 per page) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-500 ease-in-out min-h-[250px]">
          {currentItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-300 rounded-xl p-6 flex flex-col justify-start items-start w-full min-h-57  transition-shadow animate-in fade-in-50 duration-300"
            >
              <div className="h-14 mb-4 flex items-center gap-4">
                {item.companyLogo && (
                  <Image
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                    src={item.companyLogo}
                    alt={item.companyName ? `${item.companyName} logo` : "Partner company logo"}
                  />
                )}
              </div>
              <p className="text-neutral-600 text-base font-light leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {Array.from({ length: totalPages }).map((_, index) => {
            const isActive = activePage === index;
            return (
              <button
                key={index}
                onClick={() => setActivePage(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                  isActive
                    ? "w-8 h-2.5 bg-universal shadow-sm"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
