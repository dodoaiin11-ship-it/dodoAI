import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Clock, CheckCircle2, Star } from "lucide-react";

interface ProgramsSectionProps {
  darkMode: boolean;
}

const programs = [
  {
    title: "Research Internship",
    duration: "4 Weeks",
    badge: "Most Popular",
    badgeColor: "bg-violet-500",
    description: "A focused research program where you work on a defined problem statement under expert guidance.",
    deliverables: [
      "Research paper / technical report",
      "DODOAI Internship Certificate",
      "Letter of Recommendation",
      "Client partner certificate",
      "LinkedIn recommendation",
    ],
    domains: ["CSE", "ECE", "ME"],
    gradient: "from-violet-600 to-purple-700",
  },
  {
    title: "Real-Time Project Internship",
    duration: "6 Weeks",
    badge: "Best Value",
    badgeColor: "bg-blue-500",
    description: "Build and deploy a real-world project from scratch, collaborating with our engineering teams.",
    deliverables: [
      "Live deployed project",
      "DODOAI Project Certificate",
      "Letter of Recommendation",
      "Client partner certificate",
      "Project showcase opportunity",
    ],
    domains: ["CSE", "ECE"],
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    title: "Industrial Research Program",
    duration: "8 Weeks",
    badge: "Advanced",
    badgeColor: "bg-emerald-500",
    description: "Deep-dive industrial research with mentorship from DODOAI professionals and client engineers.",
    deliverables: [
      "Industry-grade research output",
      "DODOAI Excellence Certificate",
      "Premium Letter of Recommendation",
      "Multiple client certificates",
      "Interview referrals",
    ],
    domains: ["CSE", "ECE", "ME"],
    gradient: "from-emerald-600 to-teal-600",
  },
];

export function ProgramsSection({ darkMode }: ProgramsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="programs"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0d0d14]" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-500 mb-4 border border-violet-500/20">
            Our Programs
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Internship{" "}
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              Programs
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Structured programs designed to give you maximum impact, learning, and career-building credentials.
          </p>
        </motion.div>

        {/* Program Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {programs.map(({ title, duration, badge, badgeColor, description, deliverables, domains, gradient }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-3xl border overflow-hidden transition-all hover:-translate-y-1 duration-300 ${
                darkMode
                  ? "bg-[#12121a] border-white/8 hover:border-white/15"
                  : "bg-white border-gray-100 shadow-lg hover:shadow-xl"
              }`}
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${gradient}`} />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs text-white mb-2 ${badgeColor}`}>
                      {badge}
                    </span>
                    <h3 className={`text-base font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {title}
                    </h3>
                  </div>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs ${
                    darkMode ? "bg-white/8 text-gray-300" : "bg-gray-100 text-gray-600"
                  }`}>
                    <Clock className="w-3 h-3" />
                    {duration}
                  </div>
                </div>

                <p className={`text-sm leading-relaxed mb-5 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  {description}
                </p>

                {/* Domain tags */}
                <div className="flex gap-2 mb-5">
                  {domains.map((d) => (
                    <span
                      key={d}
                      className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                        darkMode ? "bg-violet-500/15 text-violet-400" : "bg-violet-50 text-violet-600"
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Deliverables */}
                <div className={`p-4 rounded-xl mb-5 ${darkMode ? "bg-white/4" : "bg-gray-50"}`}>
                  <p className={`text-xs font-semibold mb-3 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                    What You'll Receive
                  </p>
                  <ul className="space-y-2">
                    {deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className={`text-xs ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className={`text-xs ml-1 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>5.0 rating</span>
                </div>

                <button
                  onClick={() => scrollTo("#pricing")}
                  className={`w-full py-3 rounded-xl text-sm font-medium bg-gradient-to-r ${gradient} text-white hover:opacity-90 transition-opacity shadow-lg`}
                >
                  Enroll Now — ₹199
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
