import { motion } from "framer-motion";

const Footer = () => {
  const pageLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#work", label: "Work" },
    { href: "#toolkit", label: "Toolkit" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="relative py-12 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <motion.a
              href="#"
              className="inline-block font-display text-xl font-bold tracking-tight"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-foreground">Hadi</span>
              <span className="text-primary">.</span>
            </motion.a>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Mohammad Hadi Mohammadi
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Page sections
            </h2>
            <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3">
              {pageLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in touch
            </h2>
            <div className="flex flex-col items-start gap-3">
              <a
                href="#contact"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Email me
              </a>
              <a
                href="tel:+93766658875"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                +93 76 665 8875
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
