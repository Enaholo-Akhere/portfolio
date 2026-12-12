import { SITE_URL, experience, profile } from "@/lib/data";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Background } from "@/components/sections/background";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { SpotlightEffect } from "@/components/ui/spotlight";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: profile.role,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    worksFor: { "@type": "Organization", name: experience[0].company },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Auchi Polytechnic" },
    knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "WebRTC", "Socket.IO"],
    knowsLanguage: ["en", "fr"],
    sameAs: [profile.linkedin, profile.github],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Footer />
      <SpotlightEffect />
    </>
  );
}
