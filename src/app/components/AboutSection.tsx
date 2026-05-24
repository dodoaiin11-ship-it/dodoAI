import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Target, Zap, Globe, ShieldCheck } from "lucide-react";

interface AboutSectionProps {
  darkMode: boolean;
}

const pillars = [
  {
    icon: Target,
    title: "Mission-Driven",
    desc: "Empowering the next generation of engineers and researchers through hands-on, impactful projects.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Zap,
    title: "Industry-Ready",
    desc: "Every project is built around real industry problems, giving you skills employers actually need.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "AI-Powered Learning",
    desc: "Leverage cutting-edge AI tools and methodologies integrated into every internship track.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: ShieldCheck,
    title: "Certified Excellence",
    desc: "Receive certificates verified by DODOAI and recognized by our growing network of industry clients.",
    color: "from-orange-500 to-red-500",
  },
];

export function AboutSection({ darkMode }: AboutSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0d0d14]" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-500 mb-4 border border-violet-500/20">
                About DODOAI
              </span>
              <h2
                className={`mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, lineHeight: 1.2 }}
              >
                Where Ambition Meets{" "}
                <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
                  Real Research
                </span>
              </h2>
              <p className={`text-base leading-relaxed mb-6 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                DODOAI is a forward-thinking research and technology company dedicated to bridging the gap between
                academic learning and industry practice. We believe every student deserves access to meaningful
                research opportunities — regardless of their background.
              </p>
              <p className={`text-base leading-relaxed mb-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                Our internship program offers students in Computer Science, Electronics, and Mechanical Engineering
                a structured path to develop expertise, build portfolios, and earn recognized credentials — all
                at an accessible entry point of just ₹199.
              </p>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>3+</div>
                  <div className={`text-xs mt-1 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>Years Active</div>
                </div>
                <div className={`w-px h-10 ${darkMode ? "bg-white/10" : "bg-gray-200"}`} />
                <div className="text-center">
                  <div className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>20+</div>
                  <div className={`text-xs mt-1 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>Client Partners</div>
                </div>
                <div className={`w-px h-10 ${darkMode ? "bg-white/10" : "bg-gray-200"}`} />
                <div className="text-center">
                  <div className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>500+</div>
                  <div className={`text-xs mt-1 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>Interns Placed</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Pillars grid */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-5 rounded-2xl border transition-all hover:scale-[1.02] cursor-default ${
                  darkMode
                    ? "bg-white/4 border-white/8 hover:border-violet-500/30"
                    : "bg-gray-50 border-gray-100 hover:border-violet-200 hover:shadow-md"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h4 className={`mb-1 ${darkMode ? "text-white" : "text-gray-900"}`} style={{ fontWeight: 600 }}>
                  {title}
                </h4>
                <p className={`text-xs leading-relaxed ${darkMode ? "text-gray-500" : "text-gray-600"}`}>
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
