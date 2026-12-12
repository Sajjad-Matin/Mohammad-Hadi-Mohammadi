import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Work" },
    { id: "motion", label: "Motion Graphics" },
    { id: "graphic", label: "Graphic Design" },
    { id: "video", label: "Video" },
  ];

  const projects = [
    { id: 1, title: "Poster Design 01", category: "graphic", type: "image", content: "/1000039251.jpg" },
    { id: 2, title: "Poster Design 02", category: "graphic", type: "image", content: "/1000039252.jpg" },
    { id: 3, title: "Poster Design 03", category: "graphic", type: "image", content: "/1000039254.jpg" },
    { id: 4, title: "Poster Design 04", category: "graphic", type: "image", content: "/1000039255.jpg" },
    { id: 5, title: "Poster Design 05", category: "graphic", type: "image", content: "/1000039256.jpg" },
    { id: 6, title: "Poster Design 06", category: "graphic", type: "image", content: "/1000039257.jpg" },
    { id: 7, title: "Poster Design 07", category: "graphic", type: "image", content: "/1000039258.jpg" },
    { id: 8, title: "Poster Design 08", category: "graphic", type: "image", content: "/1000039259.jpg" },
    { id: 9, title: "Poster Design 09", category: "graphic", type: "image", content: "/1000039260.jpg" },
    { id: 10, title: "Poster Design 10", category: "graphic", type: "image", content: "/1000074760.jpg" },
    { id: 11, title: "Poster Design 11", category: "graphic", type: "image", content: "/1000076275.jpg" },
    { id: 12, title: "Poster Design 12", category: "graphic", type: "image", content: "/1000095620.jpg" },
    { id: 13, title: "", category: "video", type: "video", content: "/1000043788.mp4" },
    { id: 14, title: "Video Project 02", category: "video", type: "video", content: "/1000070529.mp4" },
    { id: 15, title: "Video Project 03", category: "video", type: "video", content: "/1000070530.mp4" },
    { id: 16, title: "Video Project 04", category: "video", type: "video", content: "/1000070532.mp4" },
    { id: 17, title: "Video Project 05", category: "video", type: "video", content: "/1000087246.mp4" },
    { id: 18, title: "Video Project 06", category: "video", type: "video", content: "/1000097456.mp4" },
    { id: 19, title: "Video Project 07", category: "video", type: "video", content: "/1000102621.mp4" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (p) =>
            p.category === activeFilter ||
            (activeFilter === "motion" && p.type === "video"),
        );

  return (
    <section id="work" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5 mb-6">
            Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-glow-gradient">
              Work
            </span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveFilter(id)}
              className={`px-6 py-2 rounded-full font-display text-sm font-medium transition-all duration-300 ${
                activeFilter === id
                  ? "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(187_100%_50%_/_0.3)]"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map(({ id, title, category, type, content }, index) => (
            <motion.div
              key={id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
            >
              {type === "image" ? (
                <img
                  src={content}
                  alt={title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <video
                  src={content}
                  controls
                  loop
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

              {/* Content overlay */}
              <div className={`pointer-events-none absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-all duration-500 ${
                type === "video" ? "opacity-0" : "opacity-0 group-hover:opacity-100"
              }`}>
                <motion.div
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <span className="text-xs uppercase tracking-wider text-primary mb-2 block">
                    {category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {title}
                  </h3>
                </motion.div>
              </div>

              {/* Border glow on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
