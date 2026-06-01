import { motion } from "motion/react";
import { Database, FileSpreadsheet, Code, CalendarRange, Cloud, CheckCircle2 } from "lucide-react";

export default function ToolsList() {
  const tools = [
    { name: "Google Workspace", category: "Suite", icon: Cloud, color: "text-blue-400" },
    { name: "Microsoft Excel", category: "Reports", icon: FileSpreadsheet, color: "text-green-400" },
    { name: "HTML5 & CSS3", category: "Structure", icon: Code, color: "text-orange-400" },

    { name: "Calendar Management", category: "Scheduling", icon: CalendarRange, color: "text-teal-400" },
    { name: "Airtable & Web Databases", category: "Archiving", icon: Database, color: "text-purple-400" },
  ];

  return (
    <section className="bg-dark-card border-y border-dark-border py-12 relative overflow-hidden">
      {/* Background glow strip */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 via-accent-teal/5 to-accent-blue/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left header */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left shrink-0">
          <p className="text-xs font-mono text-accent-teal uppercase tracking-widest font-semibold flex items-center gap-1.5 justify-center md:justify-start">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified Capabilities
          </p>
          <h3 className="font-heading font-bold text-lg text-white">
            Daily Operations Stack
          </h3>
        </div>

        {/* Brand Grid Container */}
        <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6 w-full md:w-auto md:flex-1">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-dark-bg/60 border border-dark-border/40 hover:border-accent-blue/50 hover:bg-dark-bg transition-all duration-300 shadow-sm shadow-black/10 group cursor-default"
              >
                <div className={`p-1.5 rounded-lg bg-dark-card border border-dark-border/50 group-hover:scale-110 transition-transform ${tool.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-xs font-mono text-gray-500 font-medium tracking-tight">
                    {tool.category}
                  </span>
                  <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                    {tool.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
