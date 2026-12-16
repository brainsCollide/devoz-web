import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import ServicesPreview from "@/components/ServicesPreview";
import FeaturedWork from "@/components/FeaturedWork";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import { getHome, getSettings, getClients, getProjects, getTestimonials, getServices, getPackageCategories } from "@/sanity/data";

export default async function Home() {
  const [home, settings, clients, projects, testimonials, services, categories] = await Promise.all([getHome(), getSettings(), getClients(), getProjects(), getTestimonials(), getServices(), getPackageCategories()]);
  return (
    <>
      <Hero home={home} settings={settings} />
      <Clients clients={clients} />
      <ServicesPreview services={services} categories={categories} />
      <FeaturedWork projects={projects} />
      <Testimonials testimonials={testimonials} />
      <CTA title={home.ctaTitle} desc={home.ctaDesc} settings={settings} />
    </>
  );
}
