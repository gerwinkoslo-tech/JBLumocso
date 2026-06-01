import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ClipboardCheck, ClipboardCopy, Ribbon, Building2, CheckSquare } from "lucide-react";
import { Certifications as CertsList } from "../data/portfolioData";

export default function Certifications() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 2500);
    });
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-dark-card/25 to-dark-bg">
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            CREDENTIALS
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            VERIFIABLE PROFESSIONAL <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">TECHNICAL CERTIFICATIONS</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
          <p className="text-gray-400 text-sm max-w-xl mt-4">
            I am highly committed to transparent capability alignment. Explore and copy the verified credential tracking codes below.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CertsList.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-card rounded-3xl border border-dark-border/60 hover:border-accent-teal/40 hover:shadow-2xl hover:shadow-accent-teal/5 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between text-left relative group grow-card"
            >
              {/* Outer decorative light */}
              <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-accent-teal opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all" />

              <div className="space-y-6">
                
                {/* Header Icon Block */}
                <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center border border-accent-blue/20 text-accent-blue">
                  <Ribbon className="w-6 h-6" />
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-lg text-white leading-snug group-hover:text-accent-teal transition-colors">
                    {cert.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                    <Building2 className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                    <span className="truncate">{cert.provider}</span>
                  </div>
                </div>

                {/* Sub info */}
                <div className="pt-4 border-t border-dark-border/40 text-xs text-gray-500 flex justify-between items-center bg-dark-bg/30 p-3 rounded-xl border border-dark-border/10">
                  <span>Completed:</span>
                  <span className="font-semibold text-gray-300">{cert.completedDate}</span>
                </div>

              </div>

              {/* Action Verification Block */}
              <div className="pt-6 mt-6 border-t border-dark-border/40">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-bold">Credential Code:</span>
                    <span className="text-xs font-mono font-semibold text-accent-teal">{cert.verificationCode}</span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(cert.verificationCode, index)}
                    className={`shrink-0 text-left py-2 px-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border ${
                      copiedIndex === index
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : "bg-dark-bg border-dark-border/60 hover:bg-dark-border hover:text-white text-gray-300"
                    }`}
                  >
                    {copiedIndex === index ? (
                      <>
                        <ClipboardCheck className="w-4 h-4 text-green-400" />
                        <span>Copied Tracker!</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCopy className="w-4 h-4 text-gray-500 hover:text-accent-teal" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Verification Board Banner */}
        <div className="mt-12 glass p-6 sm:p-8 rounded-3xl border border-dark-border/60 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6 justify-between text-left relative overflow-hidden">
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-base text-white flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-accent-teal shrink-0" />
              Verified via You Accel Career Matrix
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xl">
              These credentials represent focused, practical examinations across HTML architecture, modern CSS responsive structures, server domain names mapping, secure hosting rulesets, and multi-component web flow configurations.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-1 bg-dark-bg border border-dark-border/60 px-4.5 py-3 rounded-2xl text-xs font-mono text-gray-500">
            <span>Class of:</span>
            <span className="font-bold text-accent-teal">24/25 Academic Cycle</span>
          </div>
        </div>

      </div>
    </section>
  );
}
