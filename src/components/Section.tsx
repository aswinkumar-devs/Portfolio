import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

const Section = ({ id, title, eyebrow, children }: Props) => (
  <section id={id} className="relative z-10 py-12 px-4 sm:py-24 sm:px-6 scroll-mt-16 sm:scroll-mt-20">
    <div className="relative z-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="mb-7 sm:mb-12 text-center"
      >
        {eyebrow && (
          <span className="inline-block px-3.5 py-1 sm:px-4 rounded-full glass text-[11px] sm:text-xs uppercase tracking-widest text-primary dark:text-accent mb-3 sm:mb-4">
            {eyebrow}
          </span>
        )}
        <h2 className="text-[1.75rem] leading-tight sm:text-4xl md:text-5xl font-bold gradient-text">{title}</h2>
        <div className="mx-auto mt-3 sm:mt-4 h-1 w-16 sm:w-20 rounded-full gradient-primary" />
      </motion.div>
      {children}
    </div>
  </section>
);

export default Section;
