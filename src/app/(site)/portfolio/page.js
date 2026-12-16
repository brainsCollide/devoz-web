export const metadata = {
  title: "Portfolio",
  description: "Kumpulan project website dari DevOz: client project dan konsep desain untuk berbagai jenis bisnis.",
  alternates: { canonical: "/portfolio" },
};

import PageHero from "@/components/PageHero";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTA from "@/components/CTA";
import { getHeading, getProjects, getHome, getSettings } from "@/sanity/data";

export default async function Page() {
  const [h, projects, home, settings] = await Promise.all([getHeading("portfolio"), getProjects(), getHome(), getSettings()]);
  return (
    <>
      <PageHero {...h} />
      <PortfolioGrid projects={projects} />
      <CTA title={home.ctaTitle} desc={home.ctaDesc} settings={settings} />
    </>
  );
}
