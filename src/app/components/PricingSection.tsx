import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { CheckCircle2, Zap } from "lucide-react";

interface PricingSectionProps {
  darkMode: boolean;
}

export function PricingSection({ darkMode }: PricingSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const included = [
    "Full internship access (4–8 weeks)",
    "Dedicated research mentor",
    "Real-time project assignment",
    "DODOAI Completion Certificate",
    "Letter of Recommendation",
    "Client Partner Certificate(s)",
    "Weekly mentor check-ins",
    "Project review & feedback",
    "Alumni community access",
    "LinkedIn profile boost tips",
    "Career guidance session",
    "Certificate verification portal",
  ];

  return (
    <section
      id="pricing"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0a0a0f]" : "bg-gradient-to-b from-slate-50 to-white"}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-500 mb-4 border border-violet-500/20">
            Simple Pricing
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            One Price.{" "}
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              Everything Included.
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            No tiers, no hidden costs, no confusion. One transparent price for complete internship access.
          </p>
        </motion.div>

        {/* Main Pricing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className={`relative rounded-3xl overflow-hidden border ${
            darkMode
              ? "bg-[#12121a] border-violet-500/30"
              : "bg-white border-violet-200 shadow-2xl"
          }`}
        >
          {/* Gradient top */}
          <div className="h-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-blue-500" />

          {/* Popular badge */}
          <div className="absolute top-6 right-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 shadow-lg">
              <Zap className="w-3 h-3 text-white" />
              <span className="text-xs text-white font-medium">Best Value in India</span>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Left: Price & Info */}
              <div>
                <h3 className={`text-sm font-medium mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  DODOAI Research Internship
                </h3>
                <div className="flex items-end gap-2 mb-1">
                  <span className={`text-6xl font-black ${darkMode ? "text-white" : "text-gray-900"}`}>₹199</span>
                </div>
                <p className={`text-sm mb-2 ${darkMode ? "text-gray-500" : "text-gray-500"}`}>
                  One-time registration fee
                </p>
                <div className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md ${
                  darkMode ? "bg-red-500/10 text-red-400" : "bg-red-50 text-red-600"
                }`}>
                  <span className="line-through mr-1 opacity-60">₹2,999</span>
                  <span className="font-semibold">93% OFF — Limited Slots</span>
                </div>

                <div className={`mt-8 p-4 rounded-2xl ${darkMode ? "bg-white/4" : "bg-violet-50"}`}>
                  <p className={`text-xs font-semibold mb-2 ${darkMode ? "text-violet-400" : "text-violet-700"}`}>
                    What makes it ₹199?
                  </p>
                  <p className={`text-xs leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    DODOAI is on a mission to democratize research education. We subsidize our programs
                    through client partnerships, so students pay just a nominal fee to confirm commitment.
                  </p>
                </div>

                <button
                  onClick={() => scrollTo("#contact")}
                  className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white font-medium hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl"
                >
                  Enroll Now for ₹199 →
                </button>

                <p className={`text-xs text-center mt-3 ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
                  Secure payment • Instant confirmation • 100% authentic
                </p>
              </div>

              {/* Right: Features */}
              <div>
                <p className={`text-sm font-semibold mb-4 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                  Everything included:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {included.map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-6"
        >
          {[
            "Secure Payments",
            "Verified Certificates",
            "No Hidden Fees",
            "Instant Onboarding",
          ].map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
