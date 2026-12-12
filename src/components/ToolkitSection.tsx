import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const ToolkitSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const tools = [
    { name: "After Effects", category: "Motion" },
    { name: "Premiere Pro", category: "Video" },
    { name: "Photoshop", category: "Design" },
    { name: "Illustrator", category: "Design" },
    { name: "Blender", category: "3D" },
    { name: "Cinema 4D", category: "3D" },
    { name: "DaVinci Resolve", category: "Video" },
    { name: "Figma", category: "UI/UX" },
  ];

  return (
    <section id="toolkit" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5 mb-6">
            Tools
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-glow-gradient">
              Toolkit
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-standard software and cutting-edge tools that power my creative workflow.
          </p>
        </motion.div>

        {/* Tools grid with animated reveal */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tools.map(({ name, category }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative"
            >
              <div className="glass-card p-6 text-center h-full transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_hsl(187_100%_50%_/_0.1)]">
                {/* Tool icon placeholder */}
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center transition-all duration-300 group-hover:from-primary/20 group-hover:to-accent/20">
                  <span className="font-display text-2xl font-bold text-primary">
                    {name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-sm font-semibold mb-1 text-foreground">
                  {name}
                </h3>
                <span className="text-xs text-muted-foreground">{category}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated connecting lines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative mt-16"
        >
          <div className="flex justify-center items-center gap-2">
            <div className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-sm text-muted-foreground font-display">
              & many more
            </span>
            <div className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ToolkitSection;
