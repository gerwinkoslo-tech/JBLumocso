import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Layers, ArrowUpRight, FolderHeart, Info, X } from "lucide-react";
import { Projects } from "../data/portfolioData";
import { Project } from "../types";

export default function PortfolioGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-dark-card/25 to-dark-bg">
      <div className="absolute top-[30%] left-[5%] w-72 h-72 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            MY WORK
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            EXPLORE JEREMIE'S <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">RECENT PROJECTS</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
          <p className="text-gray-400 text-sm max-w-xl mt-4">
            These systems showcase a blend of high-precision administrative automation and clean, modern front-end engineering.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-card rounded-3xl border border-dark-border/60 overflow-hidden shadow-xl hover:shadow-2xl hover:border-accent-teal/30 transition-all duration-300 group flex flex-col h-full"
            >
              {/* Image Container with Hover Crop */}
              <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-dark-bg/80">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                
                {/* Visual Category overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-xs font-mono bg-dark-bg/85 backdrop-blur-md border border-dark-border/70 text-accent-teal px-3 py-1.5 rounded-xl font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Info Hover Button */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-teal text-dark-bg font-heading font-semibold text-xs cursor-pointer shadow-lg hover:bg-accent-blue hover:text-white transition-colors"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>View Case Study</span>
                  </button>
                </div>
              </div>

              {/* Title & Info Description */}
              <div className="p-6 text-left flex flex-col justify-between flex-grow gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-accent-teal transition-colors">
                      {project.title}
                    </h3>
                    <FolderHeart className="w-4 h-4 text-gray-600 group-hover:text-accent-teal transition-colors" />
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tags and Action Bar */}
                <div className="space-y-4 pt-4 border-t border-dark-border/40 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs font-mono text-gray-400 bg-dark-bg border border-dark-border/30 px-2.5 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-gray-300">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-accent-teal hover:text-accent-blue transition-colors flex items-center gap-1.5"
                    >
                      <span>Explore workflow</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold flex items-center gap-1">
                      <Layers className="w-3 h-3 text-accent-blue" />
                      Interactive
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Project Dialog Modal for Deep Analysis (Conversion Optimization) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-dark-bg/80 backdrop-blur-md"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-dark-card border border-dark-border w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
              >
                {/* Banner / Cover */}
                <div className="relative h-48 sm:h-64 bg-dark-bg">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/30 to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-dark-bg/85 border border-dark-border/80 text-gray-300 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Header labels */}
                  <div className="absolute bottom-6 left-6 right-6 text-left">
                    <span className="text-xs font-mono font-semibold bg-accent-teal text-dark-bg px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-white mt-2 drop-shadow-md">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content area scrolling */}
                <div className="p-6 text-left space-y-6 overflow-y-auto">
                  
                  {/* Core Description */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#00f2fe] font-bold">
                      Business Challenge & Concept:
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Impact details */}
                  <div className="bg-dark-bg/50 border border-dark-border/40 p-4 rounded-2xl flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center border border-accent-blue/20 text-accent-blue shrink-0 mt-0.5">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-mono text-gray-400 uppercase font-semibold">Target Operational Impact:</h5>
                      <span className="text-sm font-semibold text-accent-teal">{selectedProject.impact}</span>
                    </div>
                  </div>

                  {/* Technical Breakdown Tags */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#00f2fe] font-bold">
                      Tools & Stack Applied:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="text-xs font-mono text-gray-300 bg-dark-bg/80 border border-dark-border/40 px-3 py-1.5 rounded-xl">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer action buttons */}
                <div className="p-6 border-t border-dark-border/40 flex flex-wrap gap-3 mt-auto shrink-0 bg-dark-bg/20">
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      // Scroll to contact
                      const element = document.getElementById("contact");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal text-white font-heading font-semibold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <span>Inquire About Similar Integrations</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-3 rounded-xl border border-dark-border hover:bg-dark-border text-gray-300 hover:text-white transition-all text-sm font-medium"
                  >
                    Close Case Study
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
