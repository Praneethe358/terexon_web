import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  link: string;
  results: string;
}

const PortfolioGrid = () => {
  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: "Fresh Mart E-Commerce Store",
      category: "E-Commerce",
      imageUrl: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1400&q=80",
      description: "Complete e-commerce platform for a grocery store chain with inventory management",
      link: "#",
      results: "150% increase in online sales"
    },
    {
      id: 2,
      title: "Fashion Boutique Website",
      category: "Retail",
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80",
      description: "Modern website showcasing seasonal collections with advanced filtering",
      link: "#",
      results: "2000+ monthly visitors"
    },
    {
      id: 3,
      title: "Restaurant Booking System",
      category: "Food & Beverage",
      imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
      description: "Online reservation and order management system with real-time updates",
      link: "#",
      results: "300+ bookings/month"
    },
    {
      id: 4,
      title: "Beauty Salon Dashboard",
      category: "Service Business",
      imageUrl: "https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=1400&q=80",
      description: "Appointment booking and customer management portal with automated reminders",
      link: "#",
      results: "500+ active users"
    },
    {
      id: 5,
      title: "Manufacturing Co. Website",
      category: "B2B",
      imageUrl: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=1400&q=80",
      description: "Professional B2B portal for product showcase and lead generation",
      link: "#",
      results: "50+ qualified leads/month"
    },
    {
      id: 6,
      title: "Medical Clinic Portal",
      category: "Healthcare",
      imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=80",
      description: "Patient management and telemedicine platform with secure data handling",
      link: "#",
      results: "1000+ registered patients"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer border border-slate-100"
              whileHover={{ translateY: -8 }}
            >
              {/* Image with overlay */}
              <div className="h-48 bg-slate-900 relative overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-200">
                  <div className="flex items-center gap-1 mb-1">
                    <Award className="w-4 h-4 text-green-600" />
                    <p className="text-xs font-bold text-green-700">Key Result</p>
                  </div>
                  <p className="text-sm text-green-700 font-semibold">{item.results}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioGrid;
