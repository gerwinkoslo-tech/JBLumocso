import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as LucideIcons from "lucide-react";
import { Services as ServicesData } from "../data/portfolioData";

export default function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Helper method to draw correct lucide icon dynamically
  const renderIcon = (iconName: string) => {
    // Falls back to direct dynamic lookup safely
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Briefcase;
    return <IconComponent className="w-6 h-6 text-accent-teal" />;
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] right-[5%] w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-80 h-80 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            SERVICES
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            ADMIN & OPERATIONS <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">SERVICES I AM PROVIDING</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
          <p className="text-gray-400 text-sm max-w-xl mt-4">
            Click on any service card to inspect the exact key deliverables and procedural tools utilized.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ServicesData.map((service, index) => {
            const isSelected = selectedService === service.id;
            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedService(isSelected ? null : service.id)}
                className={`glass p-8 rounded-3xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden group flex flex-col justify-between ${
                  isSelected 
                    ? "border-accent-teal/50 shadow-lg shadow-accent-teal/5 bg-dark-card/90" 
                    : "border-dark-border/60 hover:border-accent-blue/30 hover:bg-dark-card/40 hover:translate-y-[-4px]"
                }`}
              >
                {/* Accent top gradient */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent-teal/0 to-transparent group-hover:via-accent-teal/30 transition-all duration-500" />
                
                <div className="space-y-4">
                  {/* Icon & Toggle Indicator */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center border border-accent-teal/25 shadow-inner">
                      {renderIcon(service.iconName)}
                    </div>
                    
                    <span className="text-xs font-mono text-gray-500 bg-dark-card border border-dark-border/40 px-2.5 py-1 rounded-md group-hover:text-accent-teal group-hover:border-accent-teal/20 transition-all duration-300">
                      {isSelected ? "Hide Deliverables" : "Show Details"}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-xl text-white group-hover:text-accent-teal transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Interactive Deliverables Accordion */}
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pt-6 mt-6 border-t border-dark-border/60 text-left"
                    >
                      <h4 className="text-xs font-mono uppercase tracking-wider text-accent-teal font-bold mb-3">
                        Procedural Scope & Tasks:
                      </h4>
                      <ul className="space-y-3">
                        {service.bulletPoints.map((point, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-2.5 text-xs text-gray-300 leading-normal">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0 mt-1.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle arrow helper if not open */}
                {!isSelected && (
                  <div className="pt-4 flex justify-end text-accent-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-semibold flex items-center gap-1.5">
                      Explore tasks <LucideIcons.ArrowRight className="w-3 h-3 animate-pulse" />
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Secondary prompt for custom scopes */}
        <div className="mt-12 glass p-6 rounded-2xl border border-dark-border/40 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-heading font-semibold text-white">Need a custom VA package tailored to your operations?</h4>
            <p className="text-xs text-gray-400">Perfect for scaling offices, startup assistance, and specific filing tasks.</p>
          </div>
          <a
            href="#contact"
            className="text-xs font-bold shrink-0 text-dark-bg bg-accent-teal px-4.5 py-2.5 rounded-xl hover:bg-accent-blue hover:text-white transition-all duration-300 flex items-center gap-1"
          >
            <span>Inquire Directly</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
