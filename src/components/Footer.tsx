import { Store, Mail, Phone, MapPin, Linkedin, Twitter, Github, Mail as MailIcon } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    Services: ["Website Development", "E-Commerce", "Mobile Apps", "UI/UX Design", "Support"],
    Company: ["About Us", "Portfolio", "Pricing", "Careers", "Contact"],
    Resources: ["Blog", "Documentation", "Case Studies", "Help Center", "FAQ"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  };

  return (
    <footer className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 text-slate-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="Teraxon" className="w-full h-full object-contain" loading="lazy" />
              </div>
              <span className="text-xl font-bold text-white">Teraxon</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Transforming businesses with innovative web solutions. We build professional websites for shopkeepers, SMEs, and enterprises.
            </p>
            <div className="space-y-3">
              <a href="mailto:teraxonweb@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors">
                <Mail className="w-4 h-4" />
                teraxonweb@gmail.com
              </a>
              <a href="tel:+919345320964" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors">
                <Phone className="w-4 h-4" />
                +91 9345320964
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4" />
                Coimbatore, Tamil Nadu, India
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Github className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-sm text-slate-500">
               © 2024 Teraxon. All rights reserved. Built with care for the web.
             </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Terms</a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
