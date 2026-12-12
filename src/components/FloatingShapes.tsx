import { motion } from "framer-motion";

const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large glowing orb */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, hsl(187 100% 50% / 0.3) 0%, transparent 70%)",
          top: "10%",
          right: "10%",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating cube 1 */}
      <motion.div
        className="absolute w-20 h-20 floating-shape"
        style={{
          top: "20%",
          left: "15%",
          perspective: "1000px",
        }}
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div
          className="w-full h-full border border-primary/30 bg-primary/5"
          style={{
            transform: "rotateX(45deg) rotateY(45deg)",
            boxShadow: "0 0 30px hsl(187 100% 50% / 0.2)",
          }}
        />
      </motion.div>

      {/* Floating triangle/pyramid */}
      <motion.div
        className="absolute floating-shape-delayed"
        style={{
          top: "60%",
          right: "20%",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div
          className="w-0 h-0 border-l-[30px] border-r-[30px] border-b-[50px] border-l-transparent border-r-transparent border-b-accent/20"
          style={{
            filter: "drop-shadow(0 0 20px hsl(260 100% 65% / 0.3))",
          }}
        />
      </motion.div>

      {/* Floating ring */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border-2 border-primary/20 floating-shape-slow"
        style={{
          top: "40%",
          left: "5%",
          boxShadow: "0 0 40px hsl(187 100% 50% / 0.15), inset 0 0 40px hsl(187 100% 50% / 0.1)",
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Small floating dots */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/40"
          style={{
            top: `${20 + i * 12}%`,
            left: `${10 + i * 15}%`,
            boxShadow: "0 0 10px hsl(187 100% 50% / 0.5)",
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Gradient mesh background */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 40%, hsl(187 100% 50% / 0.05) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 60%, hsl(260 100% 65% / 0.05) 0%, transparent 50%),
            radial-gradient(ellipse 100% 100% at 50% 100%, hsl(220 40% 6%) 0%, transparent 50%)
          `,
        }}
      />

      {/* Animated grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(187 100% 50% / 0.3)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

export default FloatingShapes;
