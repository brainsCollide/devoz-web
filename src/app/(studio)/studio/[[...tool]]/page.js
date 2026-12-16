import StudioClient from "./StudioClient";
import { hasSanity } from "@/sanity/client";

export const dynamic = "force-static";
export const metadata = { title: "DevOz Studio", robots: { index: false } };
export { viewport } from "next-sanity/studio";

export default function Page() {
  if (!hasSanity) {
    return (
      <div style={{ padding: 40, fontFamily: "system-ui", maxWidth: 560 }}>
        <h1>Sanity belum dikonfigurasi</h1>
        <p>Isi <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> di file <code>.env</code>, lalu restart <code>npm run dev</code>.</p>
      </div>
    );
  }
  return <StudioClient />;
}
