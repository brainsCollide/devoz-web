export const metadata = {
  title: "Tentang Kami",
  description: "Kenalan sama DevOz, studio web yang bantu bisnis tampil serius dan dipercaya di internet.",
  alternates: { canonical: "/tentang" },
};

import PageHero from "@/components/PageHero";
import AboutContent from "@/components/AboutContent";
import CTA from "@/components/CTA";
import { getHeading, getAbout, getHome, getSettings } from "@/sanity/data";

export default async function Page() {
  const [h, about, home, settings] = await Promise.all([getHeading("tentang"), getAbout(), getHome(), getSettings()]);
  return (
    <>
      <PageHero {...h} />
      <AboutContent about={about} />
      <CTA title={home.ctaTitle} desc={home.ctaDesc} settings={settings} />
    </>
  );
}
