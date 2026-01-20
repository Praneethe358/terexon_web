import { motion } from "framer-motion";
import {
  ShoppingCart,
  FileText,
  BarChart3,
  MessageSquare,
  Users,
  Shield,
  Smartphone,
  Globe,
  Zap,
  Bell,
  Cloud,
  HeartHandshake,
} from "lucide-react";

const features = [
  { icon: ShoppingCart, title: "Order Management", description: "Real-time order tracking with automated notifications", color: "from-sky-500 to-blue-600" },
  { icon: FileText, title: "Invoice Generation", description: "Professional PDF invoices with custom templates", color: "from-blue-500 to-indigo-600" },
  { icon: BarChart3, title: "Sales Analytics", description: "Insightful reports you can act on", color: "from-indigo-500 to-slate-600" },
  { icon: MessageSquare, title: "AI Chatbot", description: "Support that feels conversational, not robotic", color: "from-slate-500 to-emerald-500" },
  { icon: Users, title: "Stakeholder Handoffs", description: "Secure access and clear ownership", color: "from-emerald-500 to-teal-600" },
  { icon: Shield, title: "Secure Payments", description: "Payments with compliance baked in", color: "from-teal-500 to-sky-500" },
  { icon: Smartphone, title: "Mobile Ready", description: "Interfaces tuned for every screen", color: "from-sky-500 to-slate-500" },
  { icon: Globe, title: "Multi-language", description: "Speak to customers in their language", color: "from-slate-500 to-amber-500" },
  { icon: Zap, title: "Fast Performance", description: "Performance budgets monitored and met", color: "from-amber-500 to-orange-500" },
  { icon: Bell, title: "Smart Notifications", description: "Signal over noise with curated alerts", color: "from-orange-500 to-rose-500" },
  { icon: Cloud, title: "Cloud Sync", description: "Content safe, synced, and recoverable", color: "from-rose-500 to-sky-500" },
  { icon: HeartHandshake, title: "Priority Support", description: "Humans who know your context", color: "from-sky-500 to-emerald-500" },
];

const FeaturesGrid = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-sky-500/20 to-blue-500/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-400/15 to-slate-500/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Grounded capabilities for <span className="bg-gradient-to-r from-sky-300 to-emerald-200 bg-clip-text text-transparent">modern teams</span>
          </h2>
          <p className="text-xl text-purple-200/80 max-w-2xl mx-auto">
            Tools your clients will trust and your ops team can depend on.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-gradient-to-br from-slate-900/70 to-slate-800/60 rounded-xl p-6 border border-slate-700 hover:border-sky-400/60 hover:shadow-lg hover:shadow-sky-500/15 transition-all duration-300"
              whileHover={{ translateY: -5 }}
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-bold text-white mb-2 group-hover:text-sky-200 transition-colors">{feature.title}</h3>
              <p className="text-sm text-slate-200/80 leading-relaxed">{feature.description}</p>

              {/* Bottom accent */}
              <div className={`mt-4 h-1 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
