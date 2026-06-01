import { ArrowUp, ArrowRightCircle } from "lucide-react";
import { PersonalDetails } from "../data/portfolioData";

export default function Footer() {
  const handleScrollToHome = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-dark-card border-t border-dark-border py-12 relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center gap-10">
        
        {/* Top bar row */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6">
          {/* Logo brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-blue to-accent-teal flex items-center justify-center">
              <span className="font-heading font-extrabold text-xs text-dark-bg">J</span>
            </div>
            <span className="font-heading font-extrabold text-base tracking-wide text-white">
              JEREMIE LUMOCSO
            </span>
          </div>

          {/* Jump to top button */}
          <button
            onClick={handleScrollToHome}
            className="p-3 rounded-xl bg-dark-bg border border-dark-border text-gray-400 hover:text-white transition-all hover:scale-105 active:scale-95 group shadow-md"
            title="Jump to Top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Detailed credential list footer details */}
        <div className="w-full h-[1px] bg-dark-border/40" />

        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6 text-sm text-gray-500 text-center md:text-left">
          <div className="space-y-1.5">
            <p>© {new Date().getFullYear()} {PersonalDetails.name}. All rights reserved.</p>
            <p className="text-xs text-gray-600 max-w-md">
              Verifiably certified Web Development, Domain Configuration, and Office Operations specialist in Guadalupe, Cebu City, Philippines.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
            <a
              href="#about"
              className="hover:text-accent-teal transition-colors flex items-center gap-1"
            >
              <ArrowRightCircle className="w-3.5 h-3.5" /> About Portfolio
            </a>
            
            <a
              href={`mailto:${PersonalDetails.email}`}
              className="hover:text-accent-teal transition-colors"
            >
              Email Business
            </a>
            
            <a
              href={`tel:${PersonalDetails.phone}`}
              className="hover:text-accent-teal transition-colors"
            >
              Call Hotline
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
