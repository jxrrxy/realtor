"use client";

import { motion } from "framer-motion";
import { MapPin, Maximize2, BedDouble, Eye } from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { properties } from "@/lib/data";

export default function FeaturedProperties() {
  return (
    <section id="properties" className="section-padding bg-secondary/50">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Избранные объекты"
            subtitle="Актуальные предложения на рынке недвижимости. Регулярно обновляю базу объектов, чтобы вы могли выбрать лучшее."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property, index) => (
            <AnimatedSection key={property.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 image-placeholder flex items-center justify-center">
                    <div className="text-center text-white/80">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-white/20 flex items-center justify-center">
                        <span className="text-2xl font-bold">
                          {property.id}
                        </span>
                      </div>
                      <p className="text-xs">Фото объекта</p>
                    </div>
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Label */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-xs font-semibold text-dark">
                    {property.label}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-dark mb-3 line-clamp-1">
                    {property.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="line-clamp-1">{property.location}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-gold" />
                        {property.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="w-3.5 h-3.5 text-gold" />
                        {property.bedrooms} комн.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-xl font-bold text-dark">
                      {property.price}
                    </span>
                    <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark text-white text-xs font-medium hover:bg-dark-light transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      Подробнее
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}