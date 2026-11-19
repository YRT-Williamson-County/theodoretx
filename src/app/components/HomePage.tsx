// Components
import { AboutSection } from "./home/AboutSection";
import { ContactSection } from "./home/ContactSection";
import { Hero } from "./home/Hero";
import { IssuesSection } from "./home/IssuesSection";
import { PledgeBand } from "./home/PledgeBand";
import { StateBanner } from "./home/StateBanner";
import { Seo } from "./shared/Seo";

export const HomePage = () => (
  <>
    <Seo
      title="For Williamson County. For Texas."
      description="Born in Austin, raised in Round Rock. Theodore Schramm's goals for the State of Texas: schools, property taxes and public safety."
      path="/"
    />
    <Hero />
    <StateBanner />
    <AboutSection />
    <IssuesSection />
    <PledgeBand />
    <ContactSection />
  </>
);
