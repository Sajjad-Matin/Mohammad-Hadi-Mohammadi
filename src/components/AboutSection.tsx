import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import hadi from "../../public/hadi.jpg"

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Briefcase, value: "5+", label: "Years Experience" },
    { icon: Award, value: "50+", label: "Projects Completed" },
    { icon: GraduationCap, value: "15+", label: "Certifications" },
  ];

  return (
    <section id="about" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5 mb-6">
            About Me
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Passionate About{" "}
            <span className="text-transparent bg-clip-text bg-glow-gradient">
              Visual Storytelling
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/Profile area */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Gradient background */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent" />
              
              {/* Glass card effect */}
              <div className="absolute inset-4 glass-card rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                <div className="relative h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <img
                        src={hadi}
                        alt="Mohammad Hadi Mohammadi"
                        className="w-full h-full rounded-full object-cover object-top"
                      />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">
                      Mohammad Hadi Mohammadi 
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Multimedia Designer & Motion Artist
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 rounded-xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Content area */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 5 years of experience in multimedia design, I specialize in 
              creating compelling visual narratives that bridge the gap between 
              creativity and technology. My expertise spans motion graphics, video 
              production, and interactive digital experiences.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I believe in the power of visual communication to transform ideas into 
              impactful stories. Every project is an opportunity to push creative 
              boundaries and deliver exceptional results that exceed expectations.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map(({ icon: Icon, value, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="glass-card p-4 text-center"
                >
                  <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="font-display text-2xl font-bold text-foreground">
                    {value}
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
