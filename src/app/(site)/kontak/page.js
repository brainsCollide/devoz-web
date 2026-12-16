export const metadata = {
  title: "Kontak",
  description: "Hubungi DevOz lewat WhatsApp atau email untuk konsultasi website gratis.",
  alternates: { canonical: "/kontak" },
};

import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { getHeading, getServices, getSettings } from "@/sanity/data";

export default async function Page() {
  const [h, services, settings] = await Promise.all([getHeading("kontak"), getServices(), getSettings()]);
  return (
    <>
      <PageHero {...h} />
      <ContactSection settings={settings} options={[...services.map((s) => s.title), "Lainnya"]} />
    </>
  );
}
