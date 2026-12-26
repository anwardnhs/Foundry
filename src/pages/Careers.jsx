import CareersHero from "@/components/careers/CareersHero";
import WhyCommons from "@/components/careers/WhyCommons";
import LifeAtCommons from "@/components/careers/LifeAtCommons";
import OpenRoles from "@/components/careers/OpenRoles";
import HiringProcess from "@/components/careers/HiringProcess";
import PerksGrid from "@/components/careers/PerksGrid";
import CareersCTA from "@/components/careers/CareersCTA";

export default function Careers() {
  return (
    <main>
      <CareersHero />
      <WhyCommons />
      <LifeAtCommons />
      <OpenRoles />
      <HiringProcess />
      <PerksGrid />
      <CareersCTA />
    </main>
  );
}
