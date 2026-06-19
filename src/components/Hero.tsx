"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Check, Phone, Search } from "lucide-react";
import { trustIndicators, siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white to-secondary/30">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold-dark border border-gold/20 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Эксперт по недвижимости в Актау
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight text-dark"
            >
              Помогаю{" "}
              <span className="gradient-text">купить, продать</span>
              <br />
              и инвестировать в недвижимость
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              Профессиональная помощь в сделках с недвижимостью по всему
              Казахстану. Индивидуальный подход, полное юридическое
              сопровождение и гарантия безопасности каждой сделки.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-dark text-white font-semibold hover:bg-dark-light transition-all duration-300 shadow-lg shadow-dark/10 hover:shadow-xl hover:shadow-dark/15"
              >
                Получить консультацию
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#properties"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-dark/10 text-dark font-semibold hover:border-gold hover:bg-gold/5 transition-all duration-300"
              >
                <Search className="w-5 h-5" />
                Подобрать объект
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-wrap gap-8 md:gap-12"
            >
              {trustIndicators.slice(0, 3).map((indicator) => (
                <div key={indicator.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-dark">
                      {indicator.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {indicator.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main image placeholder */}
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden image-placeholder shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/80">
                    <div className="w-24 h-24 rounded-full bg-white/20 mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl font-bold">{siteConfig.name.charAt(0)}</span>
                    </div>
                    <p className="text-lg font-medium">Ваше фото</p>
                    <p className="text-sm text-white/60 mt-1">
                      Замените эту заглушку
                    </p>
                  </div>
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold-dark" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Позвоните мне</p>
                  <p className="text-sm font-bold text-dark">{siteConfig.phone}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden md:flex justify-center mt-16"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-dark transition-colors"
          >
            <span className="text-sm">Узнайте больше</span>
            <ChevronDown className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}