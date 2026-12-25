import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Highlight } from "@/components/Highlight";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Ecosystem } from "@/components/Ecosystem";
import { AchievementsStrip } from "@/components/AchievementsStrip";
import { TeamsPreview } from "@/components/TeamsPreview";
import { NewsGrid } from "@/components/NewsGrid";
import { CTASection } from "@/components/CTASection";
import { getAllTeams } from "@/services/roster";
import { getResults } from "@/services/siteContent";

export default async function HomePage() {
  const [teams, results] = await Promise.all([getAllTeams(), getResults()]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlight />
        <AchievementsStrip achievements={results} />
        <TeamsPreview teams={teams} />
        <NewsGrid />
        <WhatWeDo />
        <Ecosystem />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
