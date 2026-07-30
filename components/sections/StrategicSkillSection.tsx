import Image from "next/image";
import { MonitorCheck, MonitorX, GraduationCap, Briefcase } from "lucide-react";
import { STRATEGIC_SKILL_DATA } from "@/data/landingData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MonitorCheck,
  MonitorX,
  GraduationCap,
  Briefcase,
};

export default function StrategicSkillSection() {
  return (
    <section id="strategic-skills" className="flex justify-center items-center">
      <div className="mt-12 sm:mt-28 w-full max-w-[1280px] xl:px-6 px-4 lg:mx-10 bg-universal sm:rounded-lg flex flex-col md:flex-row">
        {/* Left Column */}
        <div className="md:w-1/2 pt-12 md:pl-6 text-white flex flex-col justify-between">
          <div>
            <h4 className="text-lg sm:text-xl font-medium">Who Should Join?</h4>
            <h1 className="text-2xl md:text-[40px] leading-[39px] capitalize mt-2 font-semibold">
              Strategic Skill Enhancement
            </h1>
          </div>
          <div className="w-[300px] justify-center hidden md:block">
            <Image
              src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
              alt="Strategic Skill Professional Illustration"
              width={300}
              height={300}
              style={{ height: "auto" }}
              sizes="300px"
            />
          </div>
        </div>

        {/* Right Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 py-12 text-white gap-10 md:w-1/2">
          {STRATEGIC_SKILL_DATA.map((item) => {
            const IconComponent = iconMap[item.iconName] || MonitorCheck;
            return (
              <div key={item.id} className="flex gap-4 sm:gap-2 flex-row sm:flex-col">
                <IconComponent className="w-10 h-10 sm:w-14 sm:h-14 mb-2 shrink-0" />
                <div>
                  <h2 className="text-base sm:text-[22px] font-semibold">{item.title}</h2>
                  <p className="text-sm sm:text-md text-gray-200">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
