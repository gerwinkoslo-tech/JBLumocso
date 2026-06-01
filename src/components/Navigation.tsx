import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Mail } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Me", id: "about" },
    { name: "Services", id: "services" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Certifications", id: "certifications" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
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
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-dark-bg/85 backdrop-blur-md border-b border-dark-border py-4 shadow-lg shadow-black/20"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-blue to-accent-teal flex items-center justify-center shadow-md shadow-accent-blue/20">
              <span className="font-heading font-extrabold text-lg text-dark-bg">J</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-wide bg-gradient-to-r from-white via-gray-200 to-accent-teal bg-clip-text text-transparent group-hover:to-accent-blue transition-all duration-300">
              JEREMIE LUMOCSO
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`text-sm font-medium relative py-1 transition-colors duration-300 hover:text-accent-teal ${
                  activeSection === item.id ? "text-accent-teal" : "text-gray-400"
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-accent-teal to-accent-blue"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Let's Talk CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
              className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-heading font-semibold text-sm text-white bg-gradient-to-r from-[#0072ff] to-[#00f2fe] hover:from-[#00f2fe] hover:to-[#0072ff] shadow-md shadow-accent-blue/20 hover:shadow-accent-teal/30 hover:shadow-lg transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/20 transform skew-x-12 -translate-x-full group-hover:animate-[wiggle_1.5s_ease-in-out_infinite] pointer-events-none" />
              <Mail className="w-4 h-4" />
              <span>Let's Talk</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg bg-dark-card border border-dark-border text-gray-300 hover:text-white transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[76px] z-45 bg-dark-bg border-b border-dark-border px-6 py-8 flex flex-col gap-6 shadow-2xl lg:hidden shadow-black/80"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`text-lg font-medium py-2 border-b border-dark-border/30 ${
                    activeSection === item.id ? "text-accent-teal pl-2 border-l-2 border-l-accent-teal" : "text-gray-400"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-heading font-semibold text-white bg-gradient-to-r from-[#0072ff] to-[#00f2fe] shadow-lg shadow-accent-blue/20"
            >
              <Mail className="w-5 h-5" />
              <span>Let's Talk</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
