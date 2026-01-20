import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { api } from "@/lib/api";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.postContact(formData);
      toast.success("Thanks for your message! We'll get back to you within 24 hours.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        message: ""
      });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-xl border border-slate-200"
    >
      <h3 className="text-2xl font-bold mb-6 text-slate-900">Send us a Message</h3>

      {/* Name */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Full Name *
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Your full name"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        />
      </div>

      {/* Email */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="your@email.com"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        />
      </div>

      {/* Phone */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 9345320964"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        />
      </div>

      {/* Company */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Company Name
        </label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Your company name"
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        />
      </div>

      {/* Project Type */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Project Type *
        </label>
        <select
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        >
          <option value="">Select a project type</option>
          <option value="website">Website Development</option>
          <option value="ecommerce">E-Commerce Store</option>
          <option value="app">Mobile App</option>
          <option value="design">UI/UX Design</option>
          <option value="maintenance">Maintenance & Support</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Budget */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Budget Range
        </label>
        <select
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-slate-900 placeholder:text-slate-500"
        >
          <option value="">Select a budget range</option>
          <option value="under-10k">Under ₹10,000</option>
          <option value="10k-25k">₹10,000 - ₹25,000</option>
          <option value="25k-50k">₹25,000 - ₹50,000</option>
          <option value="50k-100k">₹50,000 - ₹100,000</option>
          <option value="100k+">₹100,000+</option>
        </select>
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Project Details *
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Tell us about your project and requirements..."
          rows={5}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none bg-white text-slate-900 placeholder:text-slate-500"
        />
      </div>

      {/* Success Message */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2"
        >
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-green-700 font-medium">Message sent! We'll contact you soon.</p>
        </motion.div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        {loading ? "Sending..." : "Send Message"}
      </Button>

      <p className="text-xs text-slate-500 text-center mt-4">
        We typically respond within 24 hours. Required fields marked with *
      </p>
    </motion.form>
  );
};

export default ContactForm;
