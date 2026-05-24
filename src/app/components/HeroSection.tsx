import { motion } from "motion/react";
import { ArrowRight, Sparkles, Users, Award, Briefcase } from "lucide-react";

interface HeroSectionProps {
  darkMode: boolean;
}

const stats = [
  { icon: Users, value: "500+", label: "Interns Placed" },
  { icon: Award, value: "98%", label: "Satisfaction Rate" },
  { icon: Briefcase, value: "50+", label: "Live Projects" },
];

export function HeroSection({ darkMode }: HeroSectionProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden ${
        darkMode
          ? "bg-[#0a0a0f]"
          : "bg-gradient-to-br from-slate-50 via-white to-violet-50"
      }`}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full bg-blue-500/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/15 blur-3xl"
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(${darkMode ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.8)"} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.8)"} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border"
            style={{
              background: darkMode ? "rgba(139, 92, 246, 0.1)" : "rgba(139, 92, 246, 0.08)",
              borderColor: darkMode ? "rgba(139, 92, 246, 0.3)" : "rgba(139, 92, 246, 0.25)",
            }}
          >
            <Sparkles className="w-4 h-4 text-violet-500" />
            <span className={`text-sm ${darkMode ? "text-violet-300" : "text-violet-700"}`}>
              Research Internship Program 2026
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`mb-6 leading-tight ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1 }}
          >
            Launch Your{" "}
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Research Career
            </span>{" "}
            With DODOAI
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg mb-10 max-w-2xl mx-auto leading-relaxed ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Join India's premier AI-powered research internship platform. Work on real-world projects in
            CSE, ECE & ME — with certified mentorship, industry recognition, and a career-defining experience.
            All starting at just{" "}
            <span className="text-violet-500 font-semibold">₹199</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button
              onClick={() => scrollTo("#programs")}
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-xl hover:shadow-violet-500/30 hover:scale-105 transition-all duration-200"
            >
              Explore Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("#pricing")}
              className={`flex items-center justify-center gap-2 px-8 py-4 rounded-xl border transition-all hover:scale-105 duration-200 ${
                darkMode
                  ? "border-white/20 text-white hover:bg-white/5"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              View Pricing
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {stats.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className={`text-center p-4 rounded-2xl ${
                  darkMode ? "bg-white/5 border border-white/10" : "bg-white shadow-md border border-gray-100"
                }`}
              >
                <Icon className="w-5 h-5 text-violet-500 mx-auto mb-2" />
                <div className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{value}</div>
                <div className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2 ${
            darkMode ? "border-white/20" : "border-gray-300"
          }`}
        >
          <div className={`w-1 h-2 rounded-full ${darkMode ? "bg-white/50" : "bg-gray-400"}`} />
        </motion.div>
      </motion.div>
    </section>
  );
}
