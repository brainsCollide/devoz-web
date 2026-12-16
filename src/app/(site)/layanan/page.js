export const metadata = {
  title: "Layanan",
  description: "Layanan pembuatan landing page, company profile, dan website travel dari DevOz. Alur kerja jelas, harga transparan.",
  alternates: { canonical: "/layanan" },
};

import PageHero from "@/components/PageHero";
import ServicesList from "@/components/ServicesList";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import { getHeading, getServices, getPackageCategories, getSteps, getHome, getSettings } from "@/sanity/data";

export default async function Page() {
  const [h, services, categories, steps, home, settings] = await Promise.all([getHeading("layanan"), getServices(), getPackageCategories(), getSteps(), getHome(), getSettings()]);
  return (
    <>
      <PageHero {...h} />
      <ServicesList services={services} categories={categories} />
      <Process steps={steps} />
      <CTA title={home.ctaTitle} desc={home.ctaDesc} settings={settings} />
    </>
  );
}
