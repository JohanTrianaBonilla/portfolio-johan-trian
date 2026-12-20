'use client';

import { useLanguage } from './_components/language-context';
import { GlowTracker } from './_components/glow-tracker';
import { ScrollReveal } from './_components/scroll-reveal';
import {
  AboutSection,
  ContactFooter,
  ExperienceSection,
  HeroSection,
  PortfolioNav,
  ProjectsSection,
  SkillsSection,
  SocialRail,
  content,
} from './_components/portfolio-sections';

export default function Home() {
  const { language, setLanguage } = useLanguage();
  const t = content[language];

  return (
    <main className="relative min-h-screen overflow-hidden text-[var(--text-main)]">
      <ScrollReveal />
      <GlowTracker />
      <SocialRail language={language} />

      <section className="relative px-0 pb-16 pt-24 md:pb-24 md:pt-24">
        <PortfolioNav language={language} setLanguage={setLanguage} t={t} />
        <HeroSection t={t} />
      </section>

      <AboutSection t={t} />
      <ProjectsSection language={language} t={t} />
      <SkillsSection language={language} t={t} />
      <ExperienceSection t={t} />
      <ContactFooter t={t} />
    </main>
  );
}
