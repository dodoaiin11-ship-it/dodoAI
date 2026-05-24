import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StatsSectionProps {
  darkMode: boolean;
}

const stats = [
  { value: "500+", label: "Interns Placed" },
  { value: "3+", label: "Years of Excellence" },
  { value: "₹199", label: "Transparent Pricing" },
  { value: "20+", label: "Industry Partners" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "50+", label: "Active Projects" },
];

export function StatsSection({ darkMode }: StatsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className={`py-16 border-y ${
        darkMode
          ? "bg-gradient-to-r from-violet-900/20 via-[#0d0d14] to-blue-900/20 border-white/5"
          : "bg-gradient-to-r from-violet-50 via-white to-blue-50 border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="text-center"
            >
              <div
                className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent"
                style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800 }}
              >
                {value}
              </div>
              <div className={`text-xs mt-1 ${darkMode ? "text-gray-500" : "text-gray-600"}`}>{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
