import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioGrid from "@/components/PortfolioGrid";
import { motion } from "framer-motion";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      
      {/* Portfolio Header */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-slate-100">
            Our Portfolio
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Discover how we've transformed businesses with innovative web solutions and delivered measurable results
          </p>
        </motion.div>
      </section>

      {/* Portfolio Grid */}
      <PortfolioGrid />

      <Footer />
    </div>
  );
};

export default Portfolio;
