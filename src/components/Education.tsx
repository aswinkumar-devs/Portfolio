import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, School } from "lucide-react";
import Section from "./Section";

const items = [
  {
    icon: GraduationCap,
    title: "B.E. Computer Science Engineering",
    place: "Park College of Engineering and Technology",
    period: "2022 – 2026",
    score: "CGPA: 8.41",
  },
  {
    icon: School,
    title: "HSC",
    place: "Literacy Mission Matriculation Higher Secondary School, Tirupur",
    period: "2022",
    score: "84.5%",
  },
  {
    icon: School,
    title: "SSLC",
    place: "Literacy Mission Matriculation Higher Secondary School, Tirupur",
    period: "2020",
    score: "69.4%",
  },
];

const Education = () => (
  <Section id="education" eyebrow="My journey" title="Education">
    {/* Mobile-only Vertical Academic Timeline */}
    <div className="sm:hidden relative pl-7 space-y-4">
      <div
        aria-hidden="true"
        className="absolute left-[11px] top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-primary via-accent/60 to-primary/15"
      />
      {items.map((item, i) => (
        <motion.div
          key={`mobile-${item.title}`}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className="relative"
        >
          <span className="absolute -left-7 top-4 flex h-6 w-6 items-center justify-center rounded-full gradient-primary text-primary-foreground shadow-glow ring-4 ring-background">
            <item.icon size={12} />
          </span>
          <div className="glass mobile-card-shine rounded-2xl p-4 border border-border/60 shadow-card relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                <Calendar size={11} className="text-primary" />
                {item.period}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono font-bold text-primary dark:text-accent">
                <Award size={10} />
                {item.score}
              </span>
            </div>
            <h3 className="text-sm font-bold text-foreground leading-snug">{item.title}</h3>
            <p className="text-xs text-primary dark:text-accent font-medium mt-1 leading-relaxed">
              {item.place}
            </p>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Desktop / Tablet View (Unchanged System View) */}
    <div className="hidden sm:block max-w-3xl mx-auto space-y-6">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="glass rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-card hover:shadow-elegant transition-smooth relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="flex flex-row items-start gap-3.5 sm:gap-5 relative">
            <div className="p-2.5 sm:p-4 shrink-0 rounded-xl sm:rounded-2xl gradient-primary text-primary-foreground shadow-glow">
              <item.icon className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-2xl font-bold mb-0.5 sm:mb-1 leading-snug">{item.title}</h3>
              <p className="text-xs sm:text-base text-primary dark:text-accent font-medium mb-2 sm:mb-3">{item.place}</p>
              <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {item.period}
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {item.score}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
);

export default Education;
