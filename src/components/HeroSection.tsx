import { motion } from "framer-motion";
import { ArrowDown, Mail, Linkedin, Instagram } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden mt-16">
      {/* Hero content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
        >
          <span className="text-foreground">Multimedia</span>
          <br />
          <span className="text-transparent bg-clip-text bg-glow-gradient glow-text">
            Designer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Crafting immersive digital experiences through motion graphics, video
          production, and cutting-edge visual design that captivates and
          inspires.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#contact"
            className="group relative px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider overflow-hidden rounded-lg bg-primary text-primary-foreground transition-all duration-300 hover:shadow-[0_0_30px_hsl(187_100%_50%_/_0.4)]"
          >
            <span className="relative z-10">Get in Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#work"
            className="px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider border border-border rounded-lg bg-secondary/50 backdrop-blur-sm text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
          >
            View Work
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            { icon: Mail, href: "#contact", label: "Email" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Instagram, href: "#", label: "Instagram" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              className="p-3 rounded-full border border-border bg-secondary/30 backdrop-blur-sm text-muted-foreground transition-all duration-300 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_20px_hsl(187_100%_50%_/_0.2)]"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      ></motion.div>
    </section>
  );
};

export default HeroSection;
