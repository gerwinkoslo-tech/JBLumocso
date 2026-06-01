import { motion } from "motion/react";
import { CheckCircle, ShieldCheck, Mail, Phone, Award } from "lucide-react";
import { PersonalDetails } from "../data/portfolioData";

export default function AboutMe() {
  const stats = [
    { value: "3+", label: "Professional Certs", desc: "Operations & Web Credentials" },
    { value: "2+", label: "Years VA Experience", desc: "Remote Operations" },
    { value: "100%", label: "Accuracy & Speed", desc: "Data Entry Standards" }
  ];

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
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
    <section id="about" className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-dark-card/30 to-dark-bg">
      {/* Visual glowing points */}
      <div className="absolute top-[30%] left-[10%] w-64 h-64 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            ABOUT ME
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white max-w-3xl leading-tight">
            I AM AVAILABLE FOR <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">VIRTUAL ASSISTANT & OPERATIONS ANALYST</span> PROJECTS
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Demographics & Layout */}
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-6 rounded-3xl border border-dark-border/60 shadow-xl flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-teal/10 flex items-center justify-center border border-accent-teal/20 text-accent-teal">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-heading font-semibold text-white">Full Personnel Snapshot</h3>
                  <p className="text-xs text-gray-400">Verifiable details for hiring & compliance</p>
                </div>
              </div>

              {/* Personal Data Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-dark-border/40 pt-4 text-left">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Age:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.personalInfo.age} Years Old</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Civil Status:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.personalInfo.civilStatus}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Nationality:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.personalInfo.nationality}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Physical Build:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.personalInfo.height} / {PersonalDetails.personalInfo.weight}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Languages Spoken:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.languages.join(", ")}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-mono">Active Religion:</span>
                  <span className="text-sm font-semibold text-gray-200">{PersonalDetails.personalInfo.religion}</span>
                </div>
              </div>

              {/* Direct Info list */}
              <div className="bg-dark-bg/60 rounded-2xl p-4 flex flex-col gap-3 border border-dark-border/40 text-left">
                <div className="flex items-center gap-2.5 text-xs text-gray-300">
                  <CheckCircle className="w-4 h-4 text-accent-teal shrink-0" />
                  <span>Available for PST/EST and local timezone shifts</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-300">
                  <CheckCircle className="w-4 h-4 text-accent-teal shrink-0" />
                  <span>Dual specialized in Logistical Organization + Admin</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-300">
                  <CheckCircle className="w-4 h-4 text-accent-teal shrink-0" />
                  <span>Passionate about high accuracy DSWD-level data operations</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Block: Pitch & Conversion Cards */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left order-1 lg:order-2">
            <h3 className="font-heading font-bold text-xl text-gray-200">
              Why Hire Jeremie?
            </h3>
            
            <p className="text-gray-400 text-base leading-relaxed">
              I am a dedicated and meticulous professional seeking to apply administrative expertise, customer service experience, and technical skills to support organizational operations. Having completed certified web programming masterclasses alongside active administrative and service roles, I combine corporate rigor with modern technological workflows.
            </p>
            <p className="text-gray-400 text-base leading-relaxed">
              My hands-on experience spans from encoding government records within the <strong>Department of Social Welfare and Development (DSWD)</strong> to managing global calendars and correspondence for high-intensity businesses. This dual-focus allows me to build custom automated scripts, clean databases, and optimize user operations.
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-dark-card border border-dark-border/60 hover:border-accent-teal/30 p-5 rounded-2xl text-left shadow-md flex flex-col gap-1 transition-all duration-300 glow-card"
                >
                  <span className="font-heading font-extrabold text-3xl text-accent-teal bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="font-heading font-semibold text-sm text-gray-200">
                    {stat.label}
                  </span>
                  <span className="text-xs text-gray-500 font-medium leading-tight">
                    {stat.desc}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* In-Touch Button */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={handleScrollToContact}
                className="relative inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-heading font-semibold text-sm text-white bg-gradient-to-r from-accent-blue to-accent-teal hover:scale-103 transition-transform cursor-pointer shadow-lg shadow-accent-blue/10"
              >
                <span>Get In Touch</span>
                <span className="text-accent-teal">→</span>
              </button>
              
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <Award className="w-4 h-4 text-accent-teal" />
                <span>3 Verification Codes Provided Below</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
