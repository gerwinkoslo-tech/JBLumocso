import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Briefcase, GraduationCap, MapPin, ChevronRight, CornerDownRight } from "lucide-react";
import { Experiences, Educations } from "../data/portfolioData";

export default function ExperienceTimeline() {
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Decorative Orbs resembling layout */}
      <div className="absolute top-[40%] right-[5%] w-80 h-80 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            TIMELINE
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            QUALIFICATION & <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">CAREER ROADMAP</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
        </div>

        {/* Dynamic Nav Switch Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-dark-card p-1.5 rounded-2xl border border-dark-border/80 flex gap-2 w-full max-w-md shadow-md">
            
            {/* Work Tab */}
            <button
              onClick={() => setActiveTab("work")}
              className={`flex-1 py-3 px-4 rounded-xl font-heading font-semibold text-sm transition-all flex items-center justify-center gap-2 relative ${
                activeTab === "work" ? "text-dark-bg" : "text-gray-400 hover:text-white"
              }`}
            >
              <Briefcase className="w-4 h-4 z-10" />
              <span className="z-10">Employment History</span>
              {activeTab === "work" && (
                <motion.div
                  layoutId="activeTimelineTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-teal to-accent-blue shadow-lg"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>

            {/* Education Tab */}
            <button
              onClick={() => setActiveTab("education")}
              className={`flex-1 py-3 px-4 rounded-xl font-heading font-semibold text-sm transition-all flex items-center justify-center gap-2 relative ${
                activeTab === "education" ? "text-dark-bg" : "text-gray-400 hover:text-white"
              }`}
            >
              <GraduationCap className="w-4 h-4 z-10" />
              <span className="z-10">Academic Background</span>
              {activeTab === "education" && (
                <motion.div
                  layoutId="activeTimelineTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-teal to-accent-blue shadow-lg"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>

          </div>
        </div>

        {/* Timeline Content List */}
        <div className="relative text-left border-l-2 border-dark-border/60 pl-6 sm:pl-8 space-y-12 ml-4">
          
          <AnimatePresence mode="popLayout">
            {activeTab === "work" ? (
              <motion.div
                key="work"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-10"
              >
                {Experiences.map((experience, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Pulsing visual tracker node on line */}
                    <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-dark-bg border-4 border-dark-border group-hover:border-accent-teal flex items-center justify-center transition-all duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-teal scale-100 group-hover:scale-125 transition-transform" />
                    </div>

                    {/* Timeline Data Card */}
                    <div className="glass p-6 sm:p-8 rounded-3xl border border-dark-border/40 hover:border-accent-blue/30 transition-all duration-300 relative">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div className="space-y-1">
                          <span className="text-xs font-mono font-bold text-accent-teal uppercase tracking-widest bg-accent-teal/5 border border-accent-teal/15 px-2.5 py-0.5 rounded-md">
                            {experience.company}
                          </span>
                          <h3 className="font-heading font-bold text-xl text-white group-hover:text-accent-teal transition-colors mt-1.5">
                            {experience.role}
                          </h3>
                        </div>
                        <div className="flex flex-col sm:items-end gap-1 shrink-0">
                          <span className="flex items-center gap-1.5 text-xs text-accent-blue font-semibold">
                            <Calendar className="w-3.5 h-3.5" />
                            {experience.period}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                            <MapPin className="w-3 h-3 text-gray-600" />
                            {experience.location}
                          </span>
                        </div>
                      </div>

                      {/* Detail points listings */}
                      <ul className="space-y-3 pt-3 border-t border-dark-border/30">
                        {experience.details.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-2.5 text-sm text-gray-400">
                            <CornerDownRight className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-10"
              >
                {Educations.map((education, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Node */}
                    <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-dark-bg border-4 border-dark-border group-hover:border-accent-blue flex items-center justify-center transition-all duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                    </div>

                    {/* Timeline Data Card */}
                    <div className="glass p-6 sm:p-8 rounded-3xl border border-dark-border/40 hover:border-accent-blue/30 transition-all duration-300 relative text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-1.5">
                          <span className="text-xs font-mono font-bold text-accent-blue uppercase tracking-widest bg-accent-blue/5 border border-accent-blue/15 px-2.5 py-0.5 rounded-md">
                            {education.institution}
                          </span>
                          <h3 className="font-heading font-bold text-xl text-white group-hover:text-accent-blue transition-colors pt-1">
                            {education.degree}
                          </h3>
                          <p className="text-sm font-semibold text-gray-300 flex items-center gap-1.5">
                            <ChevronRight className="w-4 h-4 text-accent-teal" />
                            {education.field}
                          </p>
                        </div>
                        <div className="flex flex-col sm:items-end gap-1 shrink-0">
                          <span className="flex items-center gap-1.5 text-xs text-accent-teal font-semibold">
                            <Calendar className="w-3.5 h-3.5" />
                            {education.period}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                            <MapPin className="w-3 h-3 text-gray-600" />
                            {education.location}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
