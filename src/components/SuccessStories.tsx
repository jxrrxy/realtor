"use client";

import { motion } from "framer-motion";
import { Heart, TrendingUp, Zap, Target, Lightbulb, CheckCircle } from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { successStories } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  heart: Heart,
  trendingUp: TrendingUp,
  zap: Zap,
};

export default function SuccessStories() {
  return (
    <section id="stories" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Истории успеха"
            subtitle="Реальные истории моих клиентов — от первого обращения до успешного завершения сделки."
          />
        </AnimatedSection>

        <div className="space-y-8">
          {successStories.map((story, index) => {
            const Icon = iconMap[story.icon] || Heart;
            return (
              <AnimatedSection key={story.id} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group bg-secondary/30 rounded-2xl p-8 md:p-10 border border-border/30 hover:bg-white hover:border-gold/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="grid md:grid-cols-[1fr_2fr_1fr] gap-8 items-start">
                    {/* Icon + Title */}
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-4">
                        <Icon className="w-7 h-7 text-gold-dark" />
                      </div>
                      <h3 className="text-lg font-bold text-dark">
                        {story.title}
                      </h3>
                    </div>

                    {/* Details */}
                    <div className="space-y-5">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Target className="w-4 h-4 text-gold-dark" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-dark mb-1">
                            Цель клиента
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {story.clientGoal}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Lightbulb className="w-4 h-4 text-gold-dark" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-dark mb-1">
                            Решение
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {story.solution}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-dark mb-1">
                            Результат
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {story.result}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Result badge */}
                    <div className="hidden md:flex flex-col items-center justify-center p-5 rounded-2xl bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20">
                      <CheckCircle className="w-10 h-10 text-gold mb-2" />
                      <span className="text-sm font-bold text-gold-dark text-center">
                        Сделка <br />
                        завершена
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}