import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { TRACK_RECORD_DATA } from "@/data/landingData";

export default function TrackRecordSection() {
  return (
    <Section id="track-record" variant="white" className="py-12 md:py-16">
      <Heading subtitle="The Numbers Behind **Our Success**">
        Our **Track Record**
      </Heading>

      <div className="mx-auto max-w-[1100px] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
        {TRACK_RECORD_DATA.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center justify-start text-center px-4 md:px-8 py-6 md:py-2"
          >
            <span className="inline-flex items-center justify-center bg-[#EAF3FF] text-[#1A73E8] font-bold text-lg sm:text-xl px-7 py-2.5 rounded-full mb-4 min-w-[110px]">
              {item.badgeText}
            </span>
            <p className="text-gray-900 font-bold text-sm sm:text-base leading-snug max-w-[260px] mx-auto">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
