import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      
      {/* Contact Header */}
      <section className="py-20 bg-gradient-to-br from-slate-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-slate-800 rounded-full blur-3xl"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 text-center relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-slate-100">
            Get In Touch
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold mb-6 text-slate-100">Why Choose Us?</h3>
                <ul className="space-y-4 text-slate-300">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1 font-bold text-lg">✓</span>
                    <span className="font-medium">Expert team with 5+ years in web development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1 font-bold text-lg">✓</span>
                    <span className="font-medium">Fast turnaround times without compromising quality</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1 font-bold text-lg">✓</span>
                    <span className="font-medium">24/7 support and maintenance packages available</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1 font-bold text-lg">✓</span>
                    <span className="font-medium">Competitive pricing with transparent quotes</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 p-8 rounded-2xl border border-slate-700/60">
                <h3 className="text-xl font-bold mb-6 text-slate-100">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-slate-700/60 flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-semibold">Phone</p>
                      <p className="font-bold text-slate-200">+91 9345320964</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-slate-700/60 flex items-center justify-center mr-4">
                      <Mail className="w-6 h-6 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-semibold">Email</p>
                      <p className="font-bold text-slate-200">teraxonweb@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 rounded-lg bg-slate-700/60 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <MapPin className="w-6 h-6 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 font-semibold">Address</p>
                      <p className="font-bold text-slate-200">Coimbatore<br />Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
