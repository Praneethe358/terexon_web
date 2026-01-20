import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Layers, Wand2, Leaf, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

const InteractiveExperience = () => {
  const [demoUrl, setDemoUrl] = useState("https://modelviewer.dev/shared-assets/models/Astronaut.glb");

  useEffect(() => {
    const fallback = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";
    setDemoUrl(fallback);
  }, []);

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-8 w-64 h-64 bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-8 w-64 h-64 bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700 text-sm text-slate-200"
          >
            <Wand2 className="w-4 h-4 text-sky-300" />
            Live 3D previews • Human-friendly controls
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
          >
            See your product in motion before launch
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-base sm:text-lg text-slate-200/85 leading-relaxed"
          >
            Orbit, inspect, and iterate with interactive 3D. We host lightweight models so your customers explore details without leaving the page.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="flex flex-wrap gap-3 text-sm text-slate-300"
          >
            <span className="px-3 py-2 rounded-full bg-slate-900/70 border border-slate-700 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-300" /> Layered materials
            </span>
            <span className="px-3 py-2 rounded-full bg-slate-900/70 border border-slate-700 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-300" /> Low-carbon hosting
            </span>
            <span className="px-3 py-2 rounded-full bg-slate-900/70 border border-slate-700 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-amber-200" /> AR-ready exports
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button
              className="bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white px-6 py-5 text-lg flex items-center gap-2"
              onClick={() => window.open("https://modelviewer.dev/editor", "_blank")}
            >
              <ExternalLink className="w-4 h-4" />
              Launch interactive demo
            </Button>
            <Button variant="outline" className="border-slate-600 text-slate-100 hover:bg-slate-800/60 px-6 py-5 text-lg">
              Talk through a storyboard
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-slate-700 bg-slate-900/60 shadow-2xl shadow-slate-900/50 overflow-hidden max-w-3xl w-full mx-auto"
        >
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-800/60 to-transparent" />
          <div className="relative w-full aspect-[4/3] sm:aspect-video bg-slate-950">
            <model-viewer
              src={demoUrl}
              poster="https://modelviewer.dev/shared-assets/models/poster-astronaut.webp"
              alt="Preview of a 3D product"
              auto-rotate
              camera-controls
              ar
              ar-modes="webxr scene-viewer quick-look"
              exposure="1.1"
              environment-image="neutral"
              shadow-intensity="0.8"
              loading="lazy"
              className="w-full h-full bg-slate-950"
              style={{ touchAction: "pan-y" }}
            />
          </div>
          <div className="absolute inset-x-6 bottom-4 flex items-center justify-between text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              Live preview
            </span>
            <span className="text-slate-400">Drag to rotate • Scroll to zoom</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveExperience;
