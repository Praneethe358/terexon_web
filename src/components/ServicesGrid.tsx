import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  features: string[];
  price: string;
}

const ServicesGrid = () => {
  const services: ServiceItem[] = [
    {
      id: 1,
      icon: "🌐",
      title: "Website Development",
      description: "Custom, responsive websites built with cutting-edge technologies",
      features: [
        "Mobile-first responsive design",
        "Fast loading speeds (< 2s)",
        "Advanced SEO optimization",
        "Secure HTTPS & SSL"
      ],
      price: "₹2,000"
    },
    {
      id: 2,
      icon: "🛍️",
      title: "E-Commerce Solutions",
      description: "Full-featured online stores with secure payment integration",
      features: [
        "Product catalog management",
        "Secure payment gateway",
        "Real-time inventory tracking",
        "Advanced order management"
      ],
      price: "₹2,500"
    },
    {
      id: 3,
      icon: "📱",
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS & Android",
      features: [
        "Native iOS & Android apps",
        "Offline functionality",
        "Push notifications",
        "App store publishing"
      ],
      price: "₹3,000"
    },
    {
      id: 4,
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and intuitive user interface design with user research",
      features: [
        "Wireframing & prototyping",
        "User experience research",
        "Design systems",
        "Interactive mockups"
      ],
      price: "₹2,200"
    },
    {
      id: 5,
      icon: "📊",
      title: "Analytics & Optimization",
      description: "Tracking, analysis, and conversion rate optimization strategies",
      features: [
        "Google Analytics setup",
        "Conversion tracking",
        "Performance reports",
        "A/B testing strategy"
      ],
      price: "₹2,400"
    },
    {
      id: 6,
      icon: "🔧",
      title: "Maintenance & Support",
      description: "Ongoing support and website maintenance with 24/7 availability",
      features: [
        "24/7 priority support",
        "Security updates",
        "Performance monitoring",
        "Daily backup & recovery"
      ],
      price: "₹2,000"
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
    <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 group hover:border-blue-300"
              whileHover={{ translateY: -8 }}
            >
              {/* Icon */}
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold mb-2 text-slate-900">{service.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="flex-shrink-0">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    </div>
                    <span className="text-sm text-slate-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price & Button */}
              <div className="border-t border-slate-200 pt-6">
                <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">{service.price}</p>
                <Button
                  asChild
                  variant="default"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Link to="/contact">
                    <Zap className="w-4 h-4 mr-2" />
                    Get Started
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
