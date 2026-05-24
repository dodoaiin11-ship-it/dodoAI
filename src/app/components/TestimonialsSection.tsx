import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Quote, Star } from "lucide-react";

interface TestimonialsSectionProps {
  darkMode: boolean;
}

const testimonials = [
  {
    name: "Priya Sharma",
    role: "CSE Student, VIT Vellore",
    program: "ML Research Internship",
    text: "DODOAI gave me the hands-on ML experience I couldn't get in college. My mentor was exceptional — I published my first research paper in 6 weeks! The LOR helped me land an internship at a top MNC.",
    stars: 5,
    avatar: "PS",
    color: "from-violet-500 to-purple-600",
  },
  {
    name: "Arjun Reddy",
    role: "ECE Final Year, BITS Hyderabad",
    program: "IoT Real-Time Project",
    text: "At ₹199, this was the best investment of my engineering career. I built a complete IoT system with Raspberry Pi and got client certificates from two companies. Highly recommend to every ECE student!",
    stars: 5,
    avatar: "AR",
    color: "from-blue-500 to-cyan-600",
  },
  {
    name: "Kavitha Menon",
    role: "ME Student, NIT Trichy",
    program: "FEA Research Program",
    text: "The DODOAI team was incredibly supportive. I worked on real FEA simulations for automotive applications — something I never thought I'd do as a student. The certificate added huge value to my resume.",
    stars: 5,
    avatar: "KM",
    color: "from-emerald-500 to-teal-600",
  },
  {
    name: "Rahul Gupta",
    role: "CSE, IIT Kanpur",
    program: "NLP Research Internship",
    text: "The research guidance was world-class. My NLP project resulted in a conference submission. DODOAI's network got me connected with researchers I'd only read papers from. Exceptional value.",
    stars: 5,
    avatar: "RG",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Sneha Iyer",
    role: "ECE, Anna University",
    program: "VLSI Design Internship",
    text: "I was skeptical at first — ₹199 seemed too good to be true. But DODOAI delivered everything they promised and more. The client certificate from their partner company opened so many doors for me.",
    stars: 5,
    avatar: "SI",
    color: "from-pink-500 to-rose-600",
  },
  {
    name: "Dev Patel",
    role: "ME, SVNIT Surat",
    program: "CAD/CAM Project",
    text: "Completed a full CAD product design project with professional mentoring. The LOR I received was detailed and specific — not a generic template. It genuinely helped in my master's admissions.",
    stars: 5,
    avatar: "DP",
    color: "from-indigo-500 to-violet-600",
  },
];

export function TestimonialsSection({ darkMode }: TestimonialsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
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
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-pink-500/10 text-pink-500 mb-4 border border-pink-500/20">
            Student Stories
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Hear From Our{" "}
            <span className="bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">
              Alumni
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Real students, real results. Here's how DODOAI transformed their academic and professional journey.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(({ name, role, program, text, stars, avatar, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-2xl border relative overflow-hidden transition-all duration-300 ${
                darkMode
                  ? "bg-[#12121a] border-white/8 hover:border-white/15"
                  : "bg-white border-gray-100 shadow-md hover:shadow-xl"
              }`}
            >
              {/* Quote icon */}
              <Quote className={`w-6 h-6 mb-4 opacity-30 ${darkMode ? "text-white" : "text-gray-400"}`} />

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(stars)].map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className={`text-sm leading-relaxed mb-5 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                "{text}"
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <span className="text-xs font-bold text-white">{avatar}</span>
                </div>
                <div>
                  <div className={`text-sm font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{name}</div>
                  <div className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{role}</div>
                  <div className={`text-xs mt-0.5 ${darkMode ? "text-violet-400" : "text-violet-600"}`}>{program}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
