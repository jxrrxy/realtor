"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/CountUp";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { trustIndicators, siteConfig } from "@/lib/data";
import { Award, MapPin, Building2, Users } from "lucide-react";

const iconMap = [Award, MapPin, Building2, Users];

export default function AboutMe() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Обо мне"
            subtitle="Профессиональный риелтор с опытом работы в сфере недвижимости 10 лет. Моя цель — сделать процесс покупки, продажи или аренды недвижимости максимально комфортным и безопасным для каждого клиента."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden image-placeholder shadow-xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/80">
                    <div className="w-20 h-20 rounded-full bg-white/20 mx-auto mb-3 flex items-center justify-center">
                      <Users className="w-8 h-8" />
                    </div>
                    <p className="text-base font-medium">
                      Фотография риелтора
                    </p>
                    <p className="text-sm text-white/60 mt-1">
                      Замените эту заглушку
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-[2rem] border-2 border-gold/30 -z-10" />
            </div>
          </AnimatedSection>

          {/* Text content */}
          <AnimatedSection delay={0.3}>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-dark">
                Привет! Я — <span className="gradient-text">{siteConfig.name}</span>
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  В течение 10 лет я помогаю людям находить идеальные варианты
                  недвижимости в Актау и по всему Казахстану. За это время я
                  провел более 100 успешных сделок и заслужил доверие
                  десятков семей.
                </p>
                <p>
                  Мой подход основан на трех принципах: честность,
                  профессионализм и индивидуальный подход к каждому клиенту. Я
                  лично сопровождаю каждую сделку от начала до конца,
                  гарантируя её юридическую чистоту и безопасность.
                </p>
                <p>
                  Я регулярно прохожу обучение, слежу за изменениями в
                  законодательстве и трендами рынка недвижимости. Мои клиенты
                  получают доступ к эксклюзивным предложениям и закрытым базам
                  данных.
                </p>
              </div>

              {/* Stats with animated counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6">
                {trustIndicators.map((item, index) => {
                  const Icon = iconMap[index];
                  return (
                    <div key={item.label} className="text-center">
                      <div className="flex justify-center mb-2">
                        <Icon className="w-6 h-6 text-gold" />
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-dark">
                        <CountUp
                          value={item.value}
                          duration={2}
                          suffix={item.value.includes("+") ? "+" : ""}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}