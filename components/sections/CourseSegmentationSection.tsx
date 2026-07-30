import Image from "next/image";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Card from "@/components/ui/Card";
import { COURSE_SEGMENTATION_DATA } from "@/data/landingData";

export default function CourseSegmentationSection() {
  return (
    <Section id="course-segmentation" >
      <Heading subtitle="Flexible learning pathways tailored for every level and department in your organization">
        Tailored **Course Segmentation**
      </Heading>

 <div className="flex justify-center items-center">
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-[1232px] gap-6 px-4 sm:px-6 lg:px-12">
        {COURSE_SEGMENTATION_DATA.map((segment) => (
          <div key={segment.id} className="group flex flex-col h-full  shadow-md rounded-lg border border-[#E5E7EB]">
            <div className="relative w-full h-40 overflow-hidden bg-gray-100 rounded-t-lg">
              <Image
                src={segment.imageSrc}
                alt={segment.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1 space-y-2">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#1A73E8] transition-colors">
                {segment.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {segment.description}
              </p>
            </div>
          </div>
        ))}
      </div>
 </div>
    </Section>
  );
}
