import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const Shop = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden relative">
      <Navbar />
      
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[160px]"></div>
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px]"></div>
      </div>

      {/* Hero Section */}
      <section className="text-center py-28 px-6 mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary"
        >
          🏪 Smart Shop Websites
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-extrabold mt-6"
        >
          Take Your <span className="gradient-text">Local Shop</span><br />Online & Grow Faster
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto"
        >
          We build complete, mobile-friendly websites for shops with online orders, payments, and business management tools.
        </motion.p>
      </section>

      {/* Why Shops Need Website */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Why Every Shop Needs a Website</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "📈 More Customers", desc: "Appear on Google, attract nearby customers, and increase daily sales.", color: "text-primary" },
            { title: "⏰ 24/7 Presence", desc: "Customers can browse products anytime, even when the shop is closed.", color: "text-cyan-400" },
            { title: "💳 Easy Payments", desc: "Accept UPI, cards, and wallets directly through the website.", color: "text-emerald-400" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className={`text-xl font-semibold ${item.color} mb-2`}>{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-14">Complete Features for Shop Websites</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { title: "🛍️ Product Catalog", desc: "Add products with images, prices, offers, and availability.", color: "text-primary" },
            { title: "🛒 Online Ordering", desc: "Customers can place orders directly from the website.", color: "text-cyan-400" },
            { title: "💳 Payments", desc: "UPI, Google Pay, PhonePe, cards, and cash-on-delivery.", color: "text-emerald-400" },
            { title: "📦 Orders", desc: "Track, update, and manage customer orders easily.", color: "text-indigo-400" },
            { title: "📍 Location", desc: "Show shop location, directions, and contact details.", color: "text-pink-400" },
            { title: "📊 Dashboard", desc: "View sales, orders, and customer insights in one place.", color: "text-sky-400" },
            { title: "🔐 Secure Login", desc: "Authentication for shop owners and customers.", color: "text-red-400" },
            { title: "📱 Mobile Friendly", desc: "Works perfectly on mobile, tablet, and desktop.", color: "text-yellow-400" },
            { title: "📢 Notifications", desc: "Show discounts, deals, and send order updates.", color: "text-green-400" },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-card rounded-2xl p-6 hover:scale-105 transition-transform duration-300 group"
            >
              <h3 className={`text-lg font-semibold ${feature.color} mb-2 group-hover:gradient-text transition-all`}>{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-24 border-t border-border">
        <h2 className="text-4xl font-bold mb-4">Ready to Digitalize Your Shop?</h2>
        <p className="text-muted-foreground mb-8">Affordable, fast, and scalable solutions for every business size.</p>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;
