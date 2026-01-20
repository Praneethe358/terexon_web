import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

interface PricingPlan {
  id: number;
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

const PricingCards = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const whatsappNumber = "919345320964";

  useEffect(() => {
    const loadPricing = async () => {
      try {
        const data = await api.getPricing();
        setPlans(
          (data?.plans || []).map((plan: any, idx: number) => ({
            id: idx + 1,
            highlighted: plan.id === "professional",
            description: plan.description || plan.name,
            features: plan.features || [
              "Responsive build",
              "Contact & lead capture",
              "Analytics ready",
              "Performance monitoring",
              "Security hardening",
              "Content management setup",
            ],
            ...plan,
          }))
        );
      } catch (e) {
        console.error(e);
      }
    };
    loadPricing();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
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

  const customSolutionLink = useMemo(
    () =>
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hi! I need a custom solution. Please share more details."
      )}`,
    []
  );

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? "ring-2 ring-blue-400 md:scale-105 shadow-2xl"
                  : "shadow-lg"
              } ${
                plan.highlighted
                  ? "bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600"
                  : "bg-slate-800 border border-slate-700"
              }`}
              whileHover={{ translateY: -8 }}
            >
              {/* Recommended Badge */}
              {plan.highlighted && (
                <div className="bg-gradient-to-r from-blue-400 to-purple-400 text-slate-900 text-center py-2 text-sm font-bold flex items-center justify-center gap-2">
                  <Star className="w-4 h-4 fill-current" />
                  Most Popular - Limited Time
                </div>
              )}

              {/* Plan Info */}
              <div className="p-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-slate-100"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-blue-100" : "text-slate-400"}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-blue-400"}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.highlighted ? "text-blue-100" : "text-slate-400"}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className={`w-full mb-8 font-semibold text-base ${
                    plan.highlighted
                      ? "bg-white text-blue-600 hover:bg-slate-100"
                      : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                  }`}
                >
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      `Hi! I'm interested in the ${plan.name} plan. Please share more details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact Us on WhatsApp
                  </a>
                </Button>

                {/* Features */}
                <div className="space-y-4">
                  <p className={`font-semibold text-sm ${plan.highlighted ? "text-blue-100" : "text-slate-300"}`}>
                    What's Included:
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-blue-200" : "text-green-400"
                        }`} />
                        <span className={`text-sm ${plan.highlighted ? "text-blue-50" : "text-slate-300"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-300 mb-4 text-lg">
            ✨ All plans include a FREE domain name (.com) for the first year!
          </p>
          <p className="text-slate-400">
            Need a custom solution?{" "}
            <a
              href={customSolutionLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-blue-400 cursor-pointer hover:text-blue-300 transition-colors"
            >
              Contact us
            </a>{" "}
            for a personalized quote.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingCards;
