import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Linkedin, Mail, Phone, CalendarRange } from "lucide-react";
import { PersonalDetails } from "../data/portfolioData";

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const roles = [
    "Virtual Assistant",
    "Administrative Specialist",
    "Operations & Logistics Analyst",
    "Data Entry Specialist"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden grid-bg">
      {/* Decorative Orbs resembling the image layout */}
      <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] left-[5%] w-96 h-96 bg-accent-teal/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full animate-[fadeIn_0.8s_ease-out]">
        
        {/* Left Side: Copy/Text */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark-card border border-dark-border text-xs font-semibold uppercase tracking-wider text-accent-teal"
          >
            <span className="w-2 h-2 rounded-full bg-accent-teal animate-ping" />
            {PersonalDetails.availability}
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight"
            >
              HEY! I'M <span className="bg-gradient-to-r from-white via-gray-300 to-accent-teal bg-clip-text text-transparent">JEREMIE</span>
            </motion.h1>
            
            <div className="h-16 flex items-center">
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-accent-blue">
                I'M A{" "}
                <span className="text-accent-teal border-r-2 border-r-accent-teal pr-1 animate-pulse">
                  {roles[currentRoleIndex]}
                </span>
              </h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed"
          >
            {PersonalDetails.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-4 w-full"
          >
            <button
              onClick={() => handleScrollTo("contact")}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-heading font-semibold text-dark-bg bg-gradient-to-r from-accent-teal to-accent-blue hover:scale-105 transition-all duration-300 shadow-lg shadow-accent-teal/20"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleScrollTo("experience")}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading font-semibold text-gray-200 bg-dark-card border border-dark-border hover:bg-dark-border hover:text-white transition-all duration-300"
            >
              <CalendarRange className="w-5 h-5 text-accent-teal" />
              <span>View Experience</span>
            </button>
          </motion.div>

          {/* Social icons / Quick Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-4 pt-6 border-t border-dark-border/40 w-full"
          >
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Connect:</span>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${PersonalDetails.email}`}
                className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-accent-teal hover:border-accent-teal transition-all duration-300"
                title={PersonalDetails.email}
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={`tel:${PersonalDetails.phone}`}
                className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-accent-teal hover:border-accent-teal transition-all duration-300"
                title={PersonalDetails.phone}
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/jeremielumocso"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-accent-teal hover:border-accent-teal transition-all duration-300"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Professional Image and concentric line patterns to mirror mock */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-12 lg:py-0">
          
          {/* Circular vector lines representing the visual system from "Jenna" mockup */}
          <div className="absolute w-[120%] h-[120%] border-[0.5px] border-dark-border/20 rounded-full animate-[spin_120s_linear_infinite] pointer-events-none" />
          <div className="absolute w-[100%] h-[100%] border-[1px] border-dark-border/30 rounded-full border-dashed animate-[spin_80s_linear_infinite] pointer-events-none" />
          <div className="absolute w-[80%] h-[80%] border-[0.5px] border-dark-border/40 rounded-full pointer-events-none" />
          
          {/* Floating graphic spheres from reference layout */}
          <div className="absolute -top-4 right-10 w-8 h-8 rounded-full bg-gradient-to-tr from-accent-teal to-accent-blue shadow-lg shadow-accent-teal/50 animate-float pointer-events-none" />
          <div className="absolute top-[60%] -left-6 w-5 h-5 rounded-full bg-accent-teal/80 shadow-md animate-[float_4s_ease-in-out_infinite] pointer-events-none" />
          <div className="absolute bottom-4 right-[20%] w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-accent-blue blur-[1px] shadow-sm animate-[float_5s_ease-in-out_infinite] pointer-events-none" />

          {/* Styled Avatar Wrapper (Matches Image 2 Visual Elements perfectly) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-72 sm:w-85 aspect-[4/5] rounded-[2.5rem] bg-dark-card border border-dark-border/60 shadow-2xl p-4 overflow-hidden group"
          >
            {/* Ambient Background Glow inside the Photo Card */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent z-10" />
            <div className="absolute top-0 left-0 w-full h-full bg-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

            {/* Profile Avatar Image */}
            <img
              src={PersonalDetails.avatarUrl}
              alt={PersonalDetails.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[2rem] grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
            />

            {/* Float Badge Information inside the card */}
            <div className="absolute bottom-8 left-8 right-8 z-20 glass p-4 rounded-2xl border border-white/10 flex flex-col gap-1 shadow-xl">
              <span className="font-heading font-semibold text-white tracking-wide text-sm">{PersonalDetails.name}</span>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Cebu City, PH</span>
                <span className="text-accent-teal">Age 26 • Active</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
