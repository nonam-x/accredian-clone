import { BarChart3, Presentation, Tv2 } from "lucide-react";
import { DELIVER_RESULTS_DATA } from "@/data/landingData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  Presentation,
  Tv2,
};

export default function DeliverResultsSection() {
  return (
    <section id="deliver-results" className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-10 mx-2">
          <h2 className="text-2xl mx-1 md:text-4xl font-bold text-gray-900 leading-tight">
            How We <span className="text-universal">Deliver Results</span> That Matter?
          </h2>
          <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
            A Structured Three-Step Approach to{" "}
            <span className="text-universal">Skill Development</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 px-4">
          {DELIVER_RESULTS_DATA.map((item) => {
            const IconComponent = iconMap[item.iconName] || BarChart3;
            return (
              <div
                key={item.id}
                className="relative bg-blue-50 border border-blue-300 rounded-xl shadow-lg p-4 sm:p-6 flex flex-col items-center text-center max-w-[18rem] w-full"
              >
                {/* Side Accent Bars */}
                <div className="absolute left-[-4px] sm:left-[-8px] top-1/2 -translate-y-1/2 w-1 sm:w-2 h-12 sm:h-36 bg-universal rounded-lg" />
                <div className="absolute right-[-4px] sm:right-[-8px] top-1/2 -translate-y-1/2 w-1 sm:w-2 h-12 sm:h-36 bg-universal rounded-lg" />

                {/* Step Number Badge */}
                <div className="absolute left-[10px] top-6 -translate-y-1/2 w-6 h-6 border-blue-300 border-2 bg-white rounded-full flex justify-center items-center font-normal sm:font-bold text-center text-xs text-gray-900">
                  <p>{item.stepNumber}</p>
                </div>

                {/* Icon Container */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center bg-universal text-white rounded-full shadow-md">
                  <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>

                {/* Title */}
                <h3 className="text-md sm:text-lg font-normal sm:font-semibold text-gray-900 mt-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 hidden sm:block text-sm mt-2 max-w-[18rem]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
