import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ClipboardList, CreditCard, UserCheck, Rocket, MessageSquare } from "lucide-react";

interface ProcessSectionProps {
  darkMode: boolean;
}

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Fill the Application",
    desc: "Complete our simple online application form with your details, domain of interest, and academic background.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: CreditCard,
    step: "02",
    title: "Pay ₹199 Registration",
    desc: "Secure your spot with a one-time minimal registration fee of just ₹199 via UPI, net banking, or card.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Get Assigned a Mentor",
    desc: "Within 24 hours, you'll be matched with an expert mentor and receive your project brief and onboarding kit.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: MessageSquare,
    step: "04",
    title: "Work on Your Project",
    desc: "Collaborate with your mentor, attend weekly check-ins, and build your research or real-time project.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Rocket,
    step: "05",
    title: "Receive Your Credentials",
    desc: "Submit your deliverables and receive your certificates, LOR, and client recommendations instantly.",
    color: "from-pink-500 to-rose-500",
  },
];

export function ProcessSection({ darkMode }: ProcessSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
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
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-500 mb-4 border border-orange-500/20">
            How It Works
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Your Journey in{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              5 Simple Steps
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            From application to certification — a smooth, structured process designed for student success.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className={`hidden lg:block absolute top-16 left-[10%] right-[10%] h-px ${
            darkMode ? "bg-gradient-to-r from-transparent via-white/10 to-transparent" : "bg-gradient-to-r from-transparent via-gray-200 to-transparent"
          }`} />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map(({ icon: Icon, step, title, desc, color }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="relative mb-5 z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div
                    className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br ${color}`}
                  >
                    {i + 1}
                  </div>
                </div>

                <h3
                  className={`mb-2 text-sm font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}
                >
                  {title}
                </h3>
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
