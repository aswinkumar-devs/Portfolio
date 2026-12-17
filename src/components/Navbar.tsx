import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  User,
  Briefcase,
  Cpu,
  GraduationCap,
  FolderGit2,
  Sparkles,
  Send,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

const links = [
  { id: "about", label: "About", num: "01", icon: User },
  { id: "experience", label: "Experience", num: "02", icon: Briefcase },
  { id: "skills", label: "Skills", num: "03", icon: Cpu },
  { id: "education", label: "Education", num: "04", icon: GraduationCap },
  { id: "projects", label: "Projects", num: "05", icon: FolderGit2 },
  { id: "why-hire-me", label: "Why Hire Me", num: "06", icon: Sparkles },
  { id: "contact", label: "Contact", num: "07", icon: Send },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const y = window.scrollY + 120;
      const hero = document.getElementById("home");
      // nothing highlighted while still within the hero / at the very top
      if (hero && y < hero.offsetTop + hero.offsetHeight) {
        setActive("");
        return;
      }
      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {
          current = l.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new CustomEvent("portfolio:navigate", { detail: id }));
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled ? "lg:glass lg:shadow-card" : "bg-transparent"
      }`}
      style={{ position: "fixed" }}
    >
      <nav
        aria-label="Main navigation"
        className={`max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "max-lg:mx-3 max-lg:mt-2.5 max-lg:rounded-2xl max-lg:glass max-lg:shadow-card max-lg:border max-lg:border-primary/25 max-lg:py-2.5"
            : ""
        }`}
      >
        <Button variant="ghost"
          onClick={() => {
            document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
            setActive("");
            window.dispatchEvent(new CustomEvent("portfolio:navigate", { detail: "home" }));
          }}
          className="h-auto min-h-[40px] lg:min-h-0 px-1 lg:p-0 text-lg sm:text-xl font-bold gradient-text hover:bg-transparent hover:scale-105 transition-smooth flex items-center group"
          aria-label="Go to home"
          title="Home"
        >
          <span>AK<span className="text-foreground">.</span></span>
        </Button>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <Button variant="ghost"
                onClick={() => go(l.id)}
                className={`h-auto px-4 py-2 rounded-full text-sm font-medium transition-smooth ${
                  active === l.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <Button variant="ghost" size="icon"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="lg:hidden h-10 w-10 sm:h-9 sm:w-9 p-2 rounded-lg glass"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[60px] z-[-1] bg-black/25 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden mx-3 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-primary/25 bg-background/95 backdrop-blur-xl shadow-elegant"
            >
              <div className="p-3.5">
                <div className="flex items-center justify-between px-1 pb-2.5 mb-2.5 border-b border-border/50">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    Navigation // Modules
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  {links.map((l) => {
                    const isActive = active === l.id;
                    const Icon = l.icon;
                    const isContact = l.id === "contact";
                    return (
                      <li key={l.id} className={isContact ? "col-span-2" : ""}>
                        <button
                          type="button"
                          onClick={() => go(l.id)}
                          className={`w-full min-h-[48px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all active:scale-[0.98] ${
                            isContact
                              ? "gradient-primary text-primary-foreground shadow-glow justify-center font-semibold"
                              : isActive
                              ? "bg-primary/15 text-primary border border-primary/35 shadow-sm font-semibold"
                              : "glass border border-border/50 text-foreground/85 hover:border-primary/30"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                              isContact
                                ? "bg-white/20 text-white"
                                : isActive
                                ? "gradient-primary text-primary-foreground"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            <Icon size={14} />
                          </span>
                          <div className="min-w-0 flex-1">
                            {!isContact && (
                              <div className="text-[9px] font-mono opacity-60 leading-none mb-0.5">
                                {l.num}
                              </div>
                            )}
                            <div className="text-xs font-semibold truncate leading-tight">
                              {isContact ? "07 • Let's Connect" : l.label}
                            </div>
                          </div>
                          {isActive && !isContact && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
