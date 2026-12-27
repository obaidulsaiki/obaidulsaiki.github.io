import Hero from '@/components/home/Hero';
import AboutMe from '@/components/home/AboutMe';
import ResearchAreas from '@/components/home/ResearchAreas';
import LabSection from '@/components/home/LabSection';
import FeaturedResearch from '@/components/home/FeaturedResearch';
import SkillsShowcase from '@/components/home/SkillsShowcase';
import WorkSummary from '@/components/home/WorkSummary';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ExploreMore from '@/components/home/ExploreMore';
import WorkWithMe from '@/components/home/WorkWithMe';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutMe />
      <ResearchAreas />
      <LabSection />
      <FeaturedResearch />
      <SkillsShowcase />
      <WorkSummary />
      <FeaturedProjects />
      <WorkWithMe />
      <ExploreMore />
    </>
  );
}
