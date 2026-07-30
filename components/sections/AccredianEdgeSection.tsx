import Image from "next/image";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";

export default function AccredianEdgeSection() {
  return (
    <Section id="accredian-edge" variant="white" className="py-12 md:py-16">
      <Heading subtitle="Key Aspects of **Our Strategic Training**">
        The **Accredian Edge**
      </Heading>

      <div className="mx-auto max-w-[1264px] flex justify-center items-center px-4">
        {/* Desktop / Web SVG Image */}
        <Image
          src="/images/edge.svg"
          alt="The Accredian Edge Strategic Training Advantages"
          width={1264}
          height={600}
          sizes="(max-width: 1280px) 100vw, 1264px"
          className="hidden md:block w-full h-auto object-contain"
        />

        {/* Mobile SVG Image */}
        <Image
          src="/images/edge-mobile.svg"
          alt="The Accredian Edge Strategic Training Advantages Mobile View"
          width={600}
          height={800}
          sizes="100vw"
          className="block md:hidden w-full h-auto object-contain"
        />
      </div>
    </Section>
  );
}
