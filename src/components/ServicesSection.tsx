import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Video, Palette, Camera, Layers, Wand2, Monitor } from "lucide-react";

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Video,
      title: "Motion Graphics",
      description: "Dynamic animations and visual effects that bring stories to life with captivating movement.",
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Brand identities, marketing materials, and visual systems that communicate with clarity.",
    },
    {
      icon: Camera,
      title: "Video Production",
      description: "End-to-end video creation from concept to final cut, including filming and post-production.",
    },
    {
      icon: Layers,
      title: "3D Visualization",
      description: "Immersive 3D renders and animations that showcase products and concepts in stunning detail.",
    },
    {
      icon: Wand2,
      title: "VFX & Compositing",
      description: "Seamless visual effects integration that transforms ordinary footage into extraordinary visuals.",
    },
    {
      icon: Monitor,
      title: "UI/UX Design",
      description: "User-centered interface designs that balance aesthetics with intuitive functionality.",
    },
  ];

  return (
    <section id="services" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5 mb-6">
            Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            What I{" "}
            <span className="text-transparent bg-clip-text bg-glow-gradient">
              Do
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive multimedia solutions tailored to elevate your brand and 
            captivate your audience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative"
            >
              <div className="glass-card p-8 h-full transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_hsl(187_100%_50%_/_0.15)]">
                {/* Icon with glow */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center transition-all duration-300 group-hover:from-primary/30 group-hover:to-accent/30">
                    <Icon className="w-7 h-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 w-14 h-14 rounded-xl bg-primary/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  {title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {description}
                </p>

                {/* Hover line accent */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
