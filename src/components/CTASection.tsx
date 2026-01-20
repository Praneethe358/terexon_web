import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-60">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple-600/30 to-cyan-600/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-800/80 rounded-3xl p-8 sm:p-12 md:p-20 text-center max-w-4xl mx-auto border border-slate-700/70 overflow-hidden relative shadow-2xl shadow-slate-900/40"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-sky-500/20 to-emerald-400/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/20 to-slate-500/20 rounded-full blur-3xl" />

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 mb-6 relative z-10 mx-auto shadow-lg shadow-sky-600/40"
          >
            <Rocket className="w-8 h-8 text-white" />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white relative z-10 leading-tight">
            Ready for a site <br />
            <span className="bg-gradient-to-r from-sky-200 via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
              that feels bespoke?
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-slate-100/90 max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
            Thoughtful discovery, calm launches, and long-term stewardship. We guide you from idea to ongoing optimization.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
          >
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white px-8 py-6 text-lg flex items-center gap-2 w-full sm:w-auto shadow-lg shadow-sky-600/30">
                <Zap className="w-5 h-5" />
                Start Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="border-2 border-slate-600 text-slate-100 hover:bg-slate-800/60 hover:border-sky-400/60 px-8 py-6 text-lg w-full sm:w-auto">
                Explore Services
              </Button>
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap justify-center gap-6 relative z-10 text-purple-100 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span>Award-Winning</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span>Fast Implementation</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
