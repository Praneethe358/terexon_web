import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Soft background accents */}
      <div className="absolute top-0 left-0 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-gradient-to-br from-sky-500/20 to-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-0 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-gradient-to-tl from-emerald-400/15 to-sky-500/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-[420px] sm:w-[520px] h-[420px] sm:h-[520px] bg-gradient-to-r from-indigo-500/10 to-slate-500/10 rounded-full blur-[140px] sm:blur-[160px]" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/70 border border-slate-700/60 mb-8"
          >
            <Sparkles className="w-4 h-4 text-sky-300" />
            <span className="text-sm font-semibold text-slate-100">
              Human-first digital experiences
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-slate-50 leading-tight"
          >
            <span className="text-slate-50">Web, built with</span>
            <br />
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
              care and craft
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-slate-200/80 max-w-3xl mx-auto mb-10"
          >
            We pair thoughtful strategy with calm, intentional design to ship sites that feel tailored, trustworthy, and ready for business.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16"
          >
            <Button className="bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white px-8 py-6 text-lg flex items-center gap-2 shadow-lg shadow-sky-600/30">
              Start a project <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="border-2 border-slate-600 text-slate-100 hover:bg-slate-800/60 px-8 py-6 text-lg">
              See real work
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
          >
            {[
              { value: "10+", label: "Web builds delivered", icon: "🌐" },
              { value: "15+", label: "Client partnerships", icon: "🤝" },
              { value: "1K+", label: "Transactions supported", icon: "📦" },
              { value: "99%", label: "Monitored uptime", icon: "⚡" },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                 className="text-center p-4 bg-slate-900/70 rounded-xl border border-slate-700 hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/15 transition-all"
               >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-300 to-emerald-200 bg-clip-text text-transparent mb-1">
              {stat.value}
            </div>
                <div className="text-[11px] sm:text-xs md:text-sm text-slate-300/80 font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />
    </section>
  );
};

export default HeroSection;
