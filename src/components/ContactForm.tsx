import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, AlertCircle, RefreshCw, Mail, Phone, MapPin } from "lucide-react";
import { PersonalDetails } from "../data/portfolioData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Schedule Interview",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load draft on startup
  useEffect(() => {
    const savedDraft = localStorage.getItem("jeremie-portfolio-contact-draft");
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        setFormData((prev) => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Failed to parse contact form draft", e);
      }
    }
  }, []);

  // Sync draft to local storage on modification
  const handleInputChange = (field: string, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    localStorage.setItem("jeremie-portfolio-contact-draft", JSON.stringify(updated));
    
    // Clear field-specific error as they type
    if (errors[field]) {
      setErrors((prev) => {
        const updatedErrors = { ...prev };
        delete updatedErrors[field];
        return updatedErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please include a message describing your inquiry.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate reliable API route dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Keep name and mail, clear text draft
      const clearedDraft = { name: formData.name, email: formData.email, subject: "Schedule Interview", message: "" };
      setFormData(clearedDraft);
      localStorage.setItem("jeremie-portfolio-contact-draft", JSON.stringify(clearedDraft));
    }, 1500);
  };

  const handleResetForm = () => {
    setSubmitSuccess(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg grid-bg border-t border-dark-border/40">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-16">
          <span className="text-xs font-mono text-accent-teal uppercase tracking-widest font-bold bg-accent-teal/5 border border-accent-teal/15 px-3 py-1 rounded-full">
            GET IN TOUCH
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            BOOK AN INTERVIEW / <span className="bg-gradient-to-r from-accent-teal to-accent-blue bg-clip-text text-transparent">SECURE MY SERVICES</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-teal to-accent-blue rounded-full mt-4" />
          <p className="text-gray-400 text-sm max-w-xl mt-4">
            Send me an instant message. Standard response timeline is within 12 hours.
          </p>
        </div>

        {/* Contact Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-2xl text-white">Let's coordinate on details</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you need a dedicated virtual assistant, high-precision document and Excel sheets indexing, or responsive front-end support, I am structured to onboard and deliver immediate assistance.
              </p>

              {/* Direct Card links info */}
              <div className="space-y-4">
                
                {/* Email address */}
                <a
                  href={`mailto:${PersonalDetails.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-dark-card border border-dark-border/60 hover:border-accent-teal/30 hover:bg-dark-card/85 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal border border-accent-teal/20 group-hover:bg-accent-teal group-hover:text-dark-bg transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block font-bold">Inbox Email Address:</span>
                    <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">{PersonalDetails.email}</span>
                  </div>
                </a>

                {/* Telephone */}
                <a
                  href={`tel:${PersonalDetails.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-dark-card border border-dark-border/60 hover:border-accent-teal/30 hover:bg-dark-card/85 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue border border-accent-blue/20 group-hover:bg-accent-blue group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block font-bold">Personal Hotline (PH):</span>
                    <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">{PersonalDetails.phone}</span>
                  </div>
                </a>

                {/* Geographic HQ */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-dark-card border border-dark-border/60">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block font-bold">Administrative Base HQ:</span>
                    <span className="text-sm font-semibold text-gray-200 leading-snug">{PersonalDetails.address}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick response badge */}
            <div className="bg-accent-blue/5 border border-accent-blue/20 p-5 rounded-2xl flex flex-col gap-1">
              <span className="text-xs font-mono font-bold text-accent-teal uppercase tracking-widest">ONBOARDING READINESS:</span>
              <span className="text-sm font-bold text-white">Immediately ready to process tasks</span>
              <span className="text-xs text-gray-400 font-medium">Standard contracts deploy within 24 hours of successful interview matches.</span>
            </div>
          </div>

          {/* Right Block Form element */}
          <div className="lg:col-span-7 bg-dark-card border border-dark-border/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-center text-left relative min-h-[450px]">
            
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name input */}
                    <div className="space-y-1.5 flex flex-col">
                      <label htmlFor="contact-name" className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
                        Your Name:
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="e.g., Jane Miller"
                        className={`py-3 px-4 rounded-xl bg-dark-bg border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-teal transition-colors ${
                          errors.name ? "border-red-500/50" : "border-dark-border/80"
                        }`}
                      />
                      {errors.name && (
                        <span className="text-red-400 text-xs flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5 flex flex-col">
                      <label htmlFor="contact-email" className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
                        Your Email Address:
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="e.g., manager@company.com"
                        className={`py-3 px-4 rounded-xl bg-dark-bg border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-teal transition-colors ${
                          errors.email ? "border-red-500/50" : "border-dark-border/80"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-red-400 text-xs flex items-center gap-1 font-semibold">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Dropdown Select */}
                  <div className="space-y-1.5 flex flex-col">
                    <label htmlFor="contact-subject" className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
                      Subject / Purpose:
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      className="py-3 px-4 rounded-xl bg-dark-bg border border-dark-border/85 text-sm text-gray-300 focus:outline-none focus:border-accent-teal focus:text-white transition-colors cursor-pointer"
                    >
                      <option value="Schedule Interview">Schedule Interview / Discovery call</option>
                      <option value="Virtual Assistant Scope">Book Virtual Assistant retainer</option>
                      <option value="Data Entry Project">Custom Sheets / Data Processing task</option>
                      <option value="Web Design Project">Responsive Front-End development</option>
                      <option value="General Support">General consultation inquiry</option>
                    </select>
                  </div>

                  {/* Message body */}
                  <div className="space-y-1.5 flex flex-col">
                    <label htmlFor="contact-message" className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
                      Proposed Project Scope / Message:
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Hi Jeremie, I checked your profile. We would like to coordinate on a discovery call for..."
                      className={`p-4 rounded-xl bg-dark-bg border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-teal transition-colors resize-none ${
                        errors.message ? "border-red-500/50" : "border-dark-border/80"
                      }`}
                    />
                    {errors.message && (
                      <span className="text-red-400 text-xs flex items-center gap-1 font-semibold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Action button */}
                  <div className="pt-2 flex flex-col items-start gap-2.5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full py-4 rounded-xl bg-gradient-to-r from-accent-blue to-accent-teal hover:scale-101 text-white font-heading font-bold text-sm tracking-wide shadow-md shadow-accent-blue/15 hover:shadow-lg hover:shadow-accent-teal/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Dispatching Secure Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Dispatch Secure Message</span>
                        </>
                      )}
                    </button>
                    <span className="text-[10px] text-gray-500 font-mono">
                      *Draft preserved locally on this browser. Refreshing won't reset your message.
                    </span>
                  </div>

                </motion.form>
              ) : (
                <motion.div
                  key="success-prompt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center gap-5 p-6"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center border border-green-500/20 text-green-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-2xl text-white">Message Dispatched!</h3>
                    <p className="text-sm text-gray-400 max-w-sm leading-relaxed mx-auto">
                      Inquiry has been successfully transmitted. Jeremie B. Lumocso will reach out to you via email shortly.
                    </p>
                  </div>

                  <div className="bg-dark-bg/60 p-4 rounded-2xl border border-dark-border max-w-sm text-left">
                    <span className="text-[9px] font-mono font-bold text-accent-teal uppercase tracking-widest block mb-1">AUTOMATED ONBOARDING LOGS:</span>
                    <span className="text-xs text-gray-300">Ticket ref: <strong>#VA-LU-{Math.floor(1000 + Math.random() * 9000)}</strong>. Draft clean successfully completed.</span>
                  </div>

                  <button
                    onClick={handleResetForm}
                    className="mt-4 px-5 py-2.5 rounded-xl border border-dark-border hover:bg-dark-border text-gray-400 hover:text-white transition-colors text-xs font-semibold"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
