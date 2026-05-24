import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, FileText, Users, Handshake, BookOpen, BarChart3 } from "lucide-react";

interface OfferingsSectionProps {
  darkMode: boolean;
}

const offerings = [
  {
    icon: Award,
    title: "DODOAI Certificate",
    desc: "Official internship completion certificate from DODOAI, recognized across India's tech and engineering ecosystem.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-500/10",
  },
  {
    icon: FileText,
    title: "Letter of Recommendation",
    desc: "A personalized, detailed LOR from DODOAI leadership — a powerful credential for higher studies and job applications.",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Handshake,
    title: "Client Partner Certificates",
    desc: "Additional certificates from our industry clients, adding real-world credibility to your professional profile.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: BookOpen,
    title: "Mentorship & Guidance",
    desc: "One-on-one sessions with experienced researchers and engineers who guide you throughout your project.",
    color: "from-orange-500 to-red-500",
    bg: "bg-orange-500/10",
  },
  {
    icon: BarChart3,
    title: "Real-Time Projects",
    desc: "Work on live, production-level projects that solve real industry problems — not just academic exercises.",
    color: "from-pink-500 to-rose-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: Users,
    title: "Alumni Network",
    desc: "Join a community of DODOAI alumni spanning top companies and institutions across India and globally.",
    color: "from-indigo-500 to-violet-500",
    bg: "bg-indigo-500/10",
  },
];

export function OfferingsSection({ darkMode }: OfferingsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="offerings"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0a0a0f]" : "bg-gradient-to-b from-slate-50 to-white"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 mb-4 border border-emerald-500/20">
            What You Get
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Everything Included in{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
              ₹199
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            We believe quality education shouldn't be a luxury. Here's everything you receive at DODOAI's accessible entry price.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {offerings.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                darkMode
                  ? "bg-[#12121a] border-white/8 hover:border-white/15"
                  : "bg-white border-gray-100 shadow-md hover:shadow-xl"
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-4`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className={`text-sm font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                {title}
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`mt-14 p-8 rounded-3xl text-center relative overflow-hidden ${
            darkMode
              ? "bg-gradient-to-br from-violet-900/40 to-blue-900/40 border border-violet-500/20"
              : "bg-gradient-to-br from-violet-50 to-blue-50 border border-violet-200"
          }`}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-500/10 blur-3xl" />
          </div>
          <div className="relative z-10">
            <p className={`text-sm mb-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              All of the above for just
            </p>
            <div className={`text-5xl font-black mb-2 bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent`}>
              ₹199
            </div>
            <p className={`text-xs mb-6 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>
              One-time registration fee • No hidden charges • Lifetime certificate access
            </p>
            <button
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm font-medium hover:opacity-90 transition-opacity shadow-xl"
            >
              Register Now for ₹199
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
