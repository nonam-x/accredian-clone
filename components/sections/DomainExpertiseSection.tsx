import {
  Sparkles,
  BarChart3,
  Users,
  BookOpen,
  ShieldCheck,
  Globe,
  CreditCard,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Card from "@/components/ui/Card";
import { DOMAIN_EXPERTISE_DATA } from "@/data/landingData";

const iconMap: Record<string, any> = {
  Sparkles,
  BarChart3,
  Users,
  BookOpen,
  ShieldCheck,
  Globe,
  CreditCard,
};

export default function DomainExpertiseSection() {
  return (
    <Section id="domain-expertise" variant="white">
      <Heading subtitle="We empower teams across key technology and enterprise management domains">
        Our **Domain Expertise**
      </Heading>

   <div className="flex items-center justify-center">
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-[1120px] h-auto lg:h-[360px] gap-4">
        {DOMAIN_EXPERTISE_DATA.map((domain, index) => {
          const IconComponent = iconMap[domain.iconName] || Sparkles;
          return (
         <div
  key={domain.id}
  className={`flex flex-col items-center shadow-sm justify-center p-4 text-center border border-[#EAF3FF] rounded-lg space-y-4 hover:border-[#1A73E8]/40 ${
    index === DOMAIN_EXPERTISE_DATA.length - 1
      ? "lg:col-start-2"
      : ""
  }`}
>
              <div className="w-16 h-16 rounded-2xl bg-[#EAF3FF] text-[#1A73E8] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <IconComponent className="w-8 h-8 stroke-[1.75]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 leading-snug">
                {domain.title}
              </h3>
            </div>
          );
        })}
      </div>
   </div>
    </Section>
  );
}
