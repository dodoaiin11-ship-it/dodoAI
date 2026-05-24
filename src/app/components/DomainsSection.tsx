import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Cpu, CircuitBoard, Cog, ChevronRight } from "lucide-react";

interface DomainsSectionProps {
  darkMode: boolean;
}

const domains = [
  {
    icon: Cpu,
    code: "CSE",
    title: "Computer Science & Engineering",
    color: "from-violet-500 to-purple-700",
    glow: "rgba(139, 92, 246, 0.3)",
    topics: [
      "Machine Learning & Deep Learning",
      "Natural Language Processing",
      "Computer Vision & Image Processing",
      "Cloud Computing & DevOps",
      "Cybersecurity & Ethical Hacking",
      "Full Stack Web Development",
      "Data Science & Analytics",
      "Blockchain Technology",
    ],
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBtYWNoaW5lJTIwbGVhcm5pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3OTU1NTI4Nnww&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    icon: CircuitBoard,
    code: "ECE",
    title: "Electronics & Communication Engineering",
    color: "from-blue-500 to-cyan-600",
    glow: "rgba(59, 130, 246, 0.3)",
    topics: [
      "Embedded Systems & IoT",
      "VLSI Design & Simulation",
      "Signal Processing",
      "Wireless Communication",
      "Robotics & Automation",
      "FPGA Programming",
      "RF & Microwave Engineering",
      "Sensor Fusion & Control",
    ],
    img: "https://images.unsplash.com/photo-1581093577421-f561a654a353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHN0dWRlbnRzJTIwbGFib3JhdG9yeSUyMHdvcmt8ZW58MXx8fHwxNzc5NTU1Mjg2fDA&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    icon: Cog,
    code: "ME",
    title: "Mechanical Engineering",
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(16, 185, 129, 0.3)",
    topics: [
      "CAD/CAM & Product Design",
      "Finite Element Analysis",
      "Thermal & Fluid Dynamics",
      "Additive Manufacturing (3D Printing)",
      "Industrial Automation",
      "Renewable Energy Systems",
      "Smart Manufacturing",
      "Material Science Research",
    ],
    img: "https://images.unsplash.com/photo-1694903089438-bf28d4697d9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBtYWNoaW5lJTIwbGVhcm5pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3OTU1NTI4Nnww&ixlib=rb-4.1.0&q=80&w=600",
  },
];

export function DomainsSection({ darkMode }: DomainsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="domains"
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
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500 mb-4 border border-blue-500/20">
            Internship Domains
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700 }}
          >
            Choose Your{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Research Domain
            </span>
          </h2>
          <p className={`max-w-xl mx-auto text-base ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Three specialized tracks, each packed with cutting-edge topics and hands-on projects guided by expert mentors.
          </p>
        </motion.div>

        {/* Domain Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {domains.map(({ icon: Icon, code, title, color, glow, topics, img }, i) => (
            <motion.div
              key={code}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 ${
                darkMode
                  ? "bg-[#12121a] border-white/8 hover:border-white/15"
                  : "bg-white border-gray-100 shadow-lg hover:shadow-2xl"
              }`}
              style={{ boxShadow: `0 0 0 0 ${glow}` }}
              whileHover={{ boxShadow: `0 20px 60px ${glow}` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${color} opacity-60`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Domain Badge */}
                <div className="absolute top-4 left-4">
                  <div className={`flex items-center gap-2 bg-gradient-to-r ${color} px-3 py-1.5 rounded-full shadow-lg`}>
                    <Icon className="w-4 h-4 text-white" />
                    <span className="text-white text-xs font-bold tracking-wider">{code}</span>
                  </div>
                </div>

                <h3 className="absolute bottom-4 left-4 right-4 text-white text-sm font-semibold leading-tight">
                  {title}
                </h3>
              </div>

              {/* Topics */}
              <div className="p-5">
                <p className={`text-xs mb-3 font-medium ${darkMode ? "text-gray-500" : "text-gray-500"}`}>
                  Research Topics
                </p>
                <ul className="space-y-2">
                  {topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-violet-500 flex-shrink-0" />
                      <span className={`text-xs ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{topic}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollTo("#contact")}
                  className={`mt-5 w-full py-2.5 rounded-xl text-xs font-medium transition-all bg-gradient-to-r ${color} text-white opacity-80 hover:opacity-100 hover:shadow-lg`}
                >
                  Apply for {code} Internship →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
