import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FAQSectionProps {
  darkMode: boolean;
}

const faqs = [
  {
    q: "Who can apply for DODOAI internships?",
    a: "Any student currently enrolled in a B.Tech, B.E., M.Tech, or equivalent engineering program in CSE, ECE, or ME can apply. We also welcome MCA students for CSE tracks. There's no minimum GPA requirement — just enthusiasm and commitment.",
  },
  {
    q: "Is the ₹199 fee the only payment required?",
    a: "Yes, absolutely. ₹199 is the one-time registration fee that covers everything — your mentor, project access, certificates, LOR, and client certificates. There are no hidden charges, no subscription fees, and no additional costs of any kind.",
  },
  {
    q: "How long does the internship last?",
    a: "Depending on the program selected, internships run for 4 weeks (Research Internship), 6 weeks (Real-Time Project), or 8 weeks (Industrial Research Program). You'll receive a clear timeline upon enrollment.",
  },
  {
    q: "Are the certificates recognized by companies?",
    a: "Yes. DODOAI certificates are recognized by our industry partners and can be independently verified through our certificate portal. Client certificates from partner companies carry additional institutional weight for both jobs and higher education applications.",
  },
  {
    q: "Can I work on the internship alongside college?",
    a: "Absolutely. Our programs are designed for students — flexible schedules, async-first collaboration, and no mandatory office hours. You'll typically need 10–15 hours per week to complete your project successfully.",
  },
  {
    q: "Will I get a Letter of Recommendation?",
    a: "Yes, every intern who successfully completes the program receives a personalized LOR from DODOAI leadership. For Industrial Research Program participants, you also receive LOR support from client partner representatives.",
  },
  {
    q: "What does the certificate verification process look like?",
    a: "Each certificate has a unique verification ID. Anyone can verify its authenticity on the DODOAI certificate portal by entering the ID. This ensures our certificates are fully trustworthy for employers and academic institutions.",
  },
  {
    q: "How do I get started after paying?",
    a: "Within 24 hours of payment, you'll receive a welcome email with your mentor assignment, project brief, and access to the DODOAI intern portal. Your onboarding session will be scheduled within 48 hours.",
  },
];

function FAQItem({ q, a, darkMode }: { q: string; a: string; darkMode: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-all ${
        darkMode
          ? `border-white/8 ${open ? "bg-white/5" : "bg-[#12121a]"}`
          : `border-gray-100 ${open ? "bg-violet-50/50" : "bg-white"} shadow-sm`
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className={`text-sm font-medium pr-4 ${darkMode ? "text-white" : "text-gray-900"}`}>{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className={`w-4 h-4 flex-shrink-0 ${darkMode ? "text-gray-400" : "text-gray-500"}`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`px-5 pb-5 text-sm leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection({ darkMode }: FAQSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="faq"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0a0a0f]" : "bg-gradient-to-b from-slate-50 to-white"}`}
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500 mb-4 border border-blue-500/20">
            FAQ
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className={`text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Got questions? We've got answers. If you don't see yours, reach out to us directly.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-3"
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} darkMode={darkMode} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
