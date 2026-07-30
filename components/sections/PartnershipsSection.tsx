import Image from "next/image";
import { PARTNERS_DATA } from "@/data/landingData";

export default function PartnershipsSection() {
  // Duplicate partners array for smooth infinite marquee animation on mobile
  const marqueeData = [...PARTNERS_DATA, ...PARTNERS_DATA];

  return (
    <section id="partnerships">
      <div id="clients" className="mt-8 sm:mt-28 xl:px-12 px-4 text-center">
        <div className="text-center mx-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Our Proven <span className="text-universal">Partnerships</span>
          </h2>
          <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
            Successful Collaborations With the{" "}
            <span className="text-universal">Industry’s Best</span>
          </p>
        </div>

        <div className="w-full flex justify-center items-center mt-2">
          {/* Grid display for tablet and desktop screens */}
          <ul className="hidden sm:grid grid-cols-3 md:grid-cols-6 xl:grid-cols-6 gap-6 md:gap-8 xl:gap-12 items-center">
            {PARTNERS_DATA.map((client, index) => (
              client.logoUrl ? (
                <li
                  key={index}
                  className="flex justify-center items-center sm:p-4"
                >
                  <Image
                    src={client.logoUrl}
                    alt={`${client.name} partner logo`}
                    width={96}
                    height={96}
                    style={{ height: "auto" }}
                    className={client.className || "object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24"}
                  />
                </li>
              ) : null
            ))}
          </ul>

          {/* Continuous scrolling marquee for mobile screens */}
          <div className="sm:hidden overflow-hidden relative w-full">
            <div className="flex mt-4 whitespace-nowrap animate-marquee">
              {marqueeData.map((client, index) => (
                client.logoUrl ? (
                  <div
                    key={index}
                    className="flex justify-center items-center px-8 shrink-0"
                  >
                    <Image
                      src={client.logoUrl}
                      alt={`${client.name} partner logo`}
                      width={80}
                      height={80}
                      style={{ height: "auto" }}
                      className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
                    />
                  </div>
                ) : null
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
