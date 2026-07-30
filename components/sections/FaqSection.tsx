"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA } from "@/data/landingData";

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<string>("About the Course");
  const [openFaqId, setOpenFaqId] = useState<string | null>("1");

  const categories = ["About the Course", "About the Delivery", "Miscellaneous"];

  const filteredFaqs = FAQ_DATA.filter(
    (item) => item.category === activeCategory
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faqs" className="w-full flex justify-center mt-16 sm:mt-16 md:py-12 xl:px-12 px-4">
      <div className="w-full max-w-6xl">
        {/* Title */}
        <div className="w-full">
          <h2 className="text-2xl mx-1 md:text-4xl font-bold text-gray-900 leading-tight">
            Frequently Asked <span className="text-universal">Questions</span>
          </h2>
        </div>

        <div className="flex gap-4 mt-8 md:mt-12 md:flex-row flex-col">
          {/* Left Category Tabs */}
          <div className="w-full md:flex-[0.3] relative">
            <div className="no-scrollbar md:max-w-sm md:px-4 py-2 flex flex-row md:flex-col items-center gap-4 md:gap-6 w-full overflow-x-auto">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <div
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      const firstFaqOfCat = FAQ_DATA.find((item) => item.category === cat);
                      if (firstFaqOfCat) setOpenFaqId(firstFaqOfCat.id);
                    }}
                    className={`min-w-[160px] md:min-w-0 w-full md:max-w-xs rounded-md px-4 py-4 text-center cursor-pointer transition-all ${
                      isActive
                        ? "drop-shadow-lg md:drop-shadow-xl bg-white border border-blue-200"
                        : "border-2 border-neutral-300 bg-white"
                    }`}
                  >
                    <h1
                      className={`text-sm whitespace-nowrap max-md:text-nowrap lg:text-lg font-semibold ${
                        isActive ? "text-universal" : "text-neutral-500"
                      }`}
                    >
                      {cat}
                    </h1>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Accordion Panel */}
          <div className="w-full md:flex-[0.7] md:px-4 flex flex-col gap-4">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className=" overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 flex items-center justify-between text-left "
                  >
                    <div className="flex items-center w-full gap-2 py-2 px-2 grow">
                      <h1 className="text-base sm:text-lg font-semibold text-gray-900">
                        {faq.question}
                      </h1>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-600 transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-universal" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-4 pt-1 text-sm sm:text-base text-gray-600 ">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-6">
          <a
            href="#contact"
            className="px-6 py-3 bg-universal text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition duration-300"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </section>
  );
}
