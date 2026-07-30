import Image from "next/image";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { CircleCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <Section id="hero" variant="white" className="pt-6 pb-12 md:pt-10 md:pb-16">
      <div className="shadow-[0_4px_42px_20px_rgba(0,0,0,0.08)] mx-auto max-w-316 h-auto min-h-120 sm:h-120 rounded-lg md:rounded-3xl bg-blue-50 flex flex-col-reverse sm:flex-row items-center justify-center sm:justify-between gap-4 lg:gap-8 shadow-card overflow-visible">
        {/* Left Content Column */}
        <div className="w-full sm:w-1/2 h-auto  sm:ml-8 flex flex-col justify-between gap-4 md:gap-4 lg:gap-7 pb-12 pl-6">
          <h1 className="text-center sm:text-left cursor-context-menu text-3xl sm:text-4xl lg:text-5xl xl:text-5xl font-bold pt-8 capitalize px-8 sm:px-0 text-gray-900 leading-tight">
            Next-Gen <span className="text-universal">Expertise</span>
            <br />
            for Your<span className="text-universal"> Enterprise</span>
          </h1>

          <p className="font-medium md:font-normal text-sm sm:text-lg lg:text-2xl text-paleBlack max-w-full p-2 sm:p-0 w-full sm:max-w-[350px] text-center sm:text-start">
            Cultivate high-performance teams through expert learning.
          </p>

          <ul className="grid grid-cols-2 mx-auto sm:flex sm:mx-0 sm:justify-start sm:flex-wrap gap-4 text-sm sm:text-base text-gray-800">
            <li className="flex items-center gap-2 mb-2">
              <CircleCheck className="w-6 h-6 text-green-600 shrink-0" />
              Tailored Solutions
            </li>
            <li className="flex items-center gap-2 mb-2">
              <CircleCheck className="w-6 h-6 text-green-600 shrink-0" />
              Industry Insights
            </li>
            <li className="flex items-center gap-2 mb-2">
              <CircleCheck className="w-6 h-6 text-green-600 shrink-0" />
              Expert Guidance
            </li>
            <li className="flex items-center gap-2 mb-2 sm:hidden">
              <CircleCheck className="w-6 h-6 text-green-600 shrink-0" />
              Measurable Impact
            </li>
          </ul>

          <div className="flex mb-6 sm:mb-0 justify-center sm:justify-start">
            <Button href="#contact" variant="primary">
              <span className="text-sm md:text-xl">Enquire Now</span>
            </Button>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="flex w-full sm:w-1/2 sm:justify-end sm:items-end justify-center">
          <Image
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp"
            alt="Accredian Enterprise Training Hero Banner"
            width={600}
            height={480}
            priority
            sizes="(max-width: 640px) 80vw, 50vw"
            className="sm:w-full sm:h-full h-4/5 w-4/5 object-contain object-bottom"
          />
        </div>
      </div>
    </Section>
  );
}
