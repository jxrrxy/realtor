"use client";

import { motion } from "framer-motion";
import {
  Home,
  TrendingUp,
  Key,
  BarChart,
  Shield,
  ClipboardCheck,
} from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  home: Home,
  trendingUp: TrendingUp,
  key: Key,
  barChart: BarChart,
  shield: Shield,
  clipboardCheck: ClipboardCheck,
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-secondary/50">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Мои услуги"
            subtitle="Полный спектр услуг по недвижимости. Работаю с объектами любой сложности — от аренды квартиры до инвестиционных проектов."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group h-full bg-white rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                    <Icon className="w-7 h-7 text-gold-dark group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}