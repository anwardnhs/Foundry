import AboutHero from "@/components/about/AboutHero";
import OriginStory from "@/components/about/OriginStory";
import MissionStatement from "@/components/about/MissionStatement";
import CommonsWorks from "@/components/about/CommonsWorks";
import LeadershipPreview from "@/components/about/LeadershipPreview";
import AboutCTA from "@/components/about/AboutCTA";

export default function About() {
  return (
    <main>
      <AboutHero />
      <OriginStory />
      <MissionStatement />
      <CommonsWorks />
      <LeadershipPreview />
      <AboutCTA />
    </main>
  );
}
