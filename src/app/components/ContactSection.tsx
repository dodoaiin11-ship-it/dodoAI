import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

interface ContactSectionProps {
  darkMode: boolean;
}

export function ContactSection({ darkMode }: ContactSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: "",
    program: "",
    college: "",
    year: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border ${
    darkMode
      ? "bg-white/5 border-white/10 text-white placeholder-gray-600 focus:border-violet-500/50 focus:bg-white/8"
      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-violet-400 focus:bg-white"
  }`;

  const selectClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all border appearance-none ${
    darkMode
      ? "bg-white/5 border-white/10 text-white focus:border-violet-500/50"
      : "bg-gray-50 border-gray-200 text-gray-900 focus:border-violet-400 focus:bg-white"
  }`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-28 ${darkMode ? "bg-[#0d0d14]" : "bg-white"}`}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-500 mb-4 border border-violet-500/20">
            Get Started
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Apply for Your{" "}
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              Internship
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Fill out the form below and our team will get back to you within 24 hours with your onboarding details.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className={`p-6 rounded-2xl border ${
              darkMode ? "bg-[#12121a] border-white/8" : "bg-gray-50 border-gray-100"
            }`}>
              <h3 className={`text-base font-semibold mb-5 ${darkMode ? "text-white" : "text-gray-900"}`}>
                Contact Information
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: "Email", value: "internships@dodoai.in" },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  { icon: MapPin, label: "Location", value: "India (Remote-First)" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-violet-500" />
                    </div>
                    <div>
                      <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{label}</p>
                      <p className={`text-sm ${darkMode ? "text-gray-200" : "text-gray-800"}`}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-2xl border ${
              darkMode ? "bg-[#12121a] border-white/8" : "bg-gray-50 border-gray-100"
            }`}>
              <h4 className={`text-sm font-semibold mb-3 ${darkMode ? "text-white" : "text-gray-900"}`}>
                Response Time
              </h4>
              <div className="space-y-2">
                {[
                  ["Application Review", "Within 24 hours"],
                  ["Mentor Assignment", "Within 48 hours"],
                  ["Onboarding Session", "Within 72 hours"],
                ].map(([item, time]) => (
                  <div key={item} className="flex items-center justify-between">
                    <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{item}</span>
                    <span className={`text-xs font-medium text-violet-500`}>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-5 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border ${
              darkMode ? "border-violet-500/20" : "border-violet-200"
            }`}>
              <p className={`text-xs font-semibold mb-1 ${darkMode ? "text-violet-300" : "text-violet-700"}`}>
                🎓 Limited Seats Available
              </p>
              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                We limit each batch to ensure personalized mentorship. Apply early to secure your spot.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className={`h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl border ${
                darkMode ? "bg-[#12121a] border-white/8" : "bg-gray-50 border-gray-100"
              }`}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                </motion.div>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  Application Submitted!
                </h3>
                <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                  Thank you! Our team will review your application and reach out within 24 hours with next steps.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 rounded-lg bg-violet-600 text-white text-sm hover:opacity-90 transition-opacity"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`p-8 rounded-3xl border ${
                  darkMode ? "bg-[#12121a] border-white/8" : "bg-white border-gray-100 shadow-xl"
                }`}
              >
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    required
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    required
                    placeholder="College / University *"
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <select
                    required
                    value={form.domain}
                    onChange={(e) => setForm({ ...form, domain: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">Select Domain *</option>
                    <option value="cse">CSE — Computer Science</option>
                    <option value="ece">ECE — Electronics</option>
                    <option value="me">ME — Mechanical</option>
                  </select>
                  <select
                    required
                    value={form.program}
                    onChange={(e) => setForm({ ...form, program: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">Select Program *</option>
                    <option value="research">Research Internship (4W)</option>
                    <option value="project">Real-Time Project (6W)</option>
                    <option value="industrial">Industrial Research (8W)</option>
                  </select>
                </div>
                <div className="mb-4">
                  <select
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">Current Year of Study *</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                    <option value="pg">Post Graduate</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  placeholder="Tell us about your research interests or project ideas (optional)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none mb-6`}
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white font-medium hover:opacity-90 hover:scale-[1.01] transition-all shadow-xl"
                >
                  <Send className="w-4 h-4" />
                  Submit Application — Enroll for ₹199
                </button>
                <p className={`text-xs text-center mt-3 ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
                  Payment link will be sent to your email after form submission
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
