import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ToolsList from "./components/ToolsList";
import AboutMe from "./components/AboutMe";
import Services from "./components/Services";
import PortfolioGrid from "./components/PortfolioGrid";
import ExperienceTimeline from "./components/ExperienceTimeline";
import Certifications from "./components/Certifications";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-dark-bg min-h-screen text-gray-200 selection:bg-accent-teal selection:text-dark-bg overflow-x-hidden antialiased">
      {/* Dynamic fixed Header Navigation */}
      <Navigation />

      <main className="relative">
        {/* Modern visual grid line behind components */}
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none z-0" />

        {/* Hero Segment */}
        <Hero />

        {/* Core verified services logo indicator */}
        <ToolsList />

        {/* Detailed biographical/demographics profile */}
        <AboutMe />

        {/* Interactive services index cards */}
        <Services />

        {/* Dual special projects slider */}
        <PortfolioGrid />

        {/* Integrated work-and-school visual ledger */}
        <ExperienceTimeline />

        {/* Validated certification keys checker */}
        <Certifications />

        {/* LocalDraft secure messaging element */}
        <ContactForm />
      </main>

      {/* Styled bottom navigation footer panel */}
      <Footer />
    </div>
  );
}
