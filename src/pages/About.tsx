import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamGrid from "@/components/TeamGrid";
import { motion } from "framer-motion";
import { CheckCircle, Zap, Target } from "lucide-react";

const About = () => {
  const stats = [
    { number: "10", label: "Projects Completed", icon: "🚀" },
    { number: "15", label: "Happy Clients", icon: "😊" },
    { number: "1+", label: "Years Experience", icon: "⭐" },
    { number: "24/7", label: "Customer Support", icon: "🛡️" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      
      {/* About Header */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 text-center relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-slate-100">
            About Us
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Building digital solutions that transform businesses and create lasting impact
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-slate-100">Our Story</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                Founded in 2025, our company emerged from a simple belief: every business, regardless of size, deserves a professional, modern web presence. What started as a small team of passionate developers has grown into a full-service web development agency.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed mb-4">
                We specialize in helping local shopkeepers, SMEs, and enterprises establish their digital footprint. Our mission is to transform businesses through thoughtful design, robust technology, and exceptional service.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                Today, we're proud to have helped dozens of businesses go digital, creating digital solutions that drive growth and success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl border border-slate-700/60 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold text-slate-200 mb-2">{stat.number}</div>
                <div className="text-slate-400 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-12 text-slate-100"
          >
            Our Core Values
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Quality First",
                description: "We never compromise on quality. Every project is built to perfection.",
                color: "from-slate-700 to-slate-600"
              },
              {
                icon: Zap,
                title: "Customer Focused",
                description: "Your success is our success. We prioritize your goals and growth.",
                color: "from-slate-700 to-slate-600"
              },
              {
                icon: CheckCircle,
                title: "Innovation",
                description: "We stay updated with latest technologies to deliver cutting-edge solutions.",
                color: "from-slate-700 to-slate-600"
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl border border-slate-700/60 hover:shadow-xl transition-shadow"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${value.color} flex items-center justify-center mb-4`}>
                  <value.icon className="w-6 h-6 text-slate-200" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-100">{value.title}</h3>
                <p className="text-slate-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-12 text-slate-100"
          >
            Meet Our Team
          </motion.h2>
          <TeamGrid />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
