"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Camera,
  Video,
  SendHorizontal,
} from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send the form data to a backend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Свяжитесь со мной"
            subtitle="Готов ответить на ваши вопросы и помочь с выбором недвижимости. Напишите или позвоните — я на связи!"
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact form */}
          <AnimatedSection delay={0.2}>
            <div className="bg-secondary/30 rounded-2xl p-8 md:p-10 border border-border/30">
              <h3 className="text-2xl font-bold text-dark mb-2">
                Оставьте заявку
              </h3>
              <p className="text-muted-foreground mb-8">
                Заполните форму, и я свяжусь с вами в ближайшее время
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-dark mb-2">
                    Заявка отправлена!
                  </h4>
                  <p className="text-muted-foreground">
                    Спасибо! Я свяжусь с вами в ближайшее время.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-dark mb-2"
                    >
                      Ваше имя
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Как к вам обращаться?"
                      className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-dark placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-dark mb-2"
                    >
                      Номер телефона
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      placeholder="+7 (___) ___-__-__"
                      className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-dark placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-dark mb-2"
                    >
                      Сообщение
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Опишите, что вас интересует..."
                      className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-dark placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-dark text-white font-semibold hover:bg-dark-light transition-all duration-300 shadow-lg shadow-dark/10"
                  >
                    <Send className="w-5 h-5" />
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>

          {/* Contact info */}
          <AnimatedSection delay={0.3}>
            <div className="space-y-8">
              {/* Quick contact buttons */}
              <div className="space-y-4">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-4 p-5 rounded-xl bg-secondary/50 border border-border/30 hover:bg-gold/5 hover:border-gold/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Phone className="w-6 h-6 text-gold-dark" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Позвоните</p>
                    <p className="font-semibold text-dark">{siteConfig.phone}</p>
                  </div>
                </a>

                {/* Email removed as requested */}

                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-xl bg-green-50 border border-green-200 hover:bg-green-100 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-green-600 font-medium">
                      WhatsApp
                    </p>
                    <p className="font-semibold text-dark">
                      Написать в WhatsApp
                    </p>
                  </div>
                  <SendHorizontal className="w-5 h-5 text-green-600 ml-auto" />
                </a>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 p-5 rounded-xl bg-secondary/50 border border-border/30">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold-dark" />
                </div>
                <div>
                  <p className="font-semibold text-dark mb-1">Адрес</p>
                  <p className="text-muted-foreground">{siteConfig.address}</p>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center hover:bg-pink-100 transition-colors"
                  aria-label="Instagram"
                >
                  <Camera className="w-5 h-5 text-pink-600" />
                </a>
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center hover:bg-sky-100 transition-colors"
                  aria-label="Telegram"
                >
                  <SendHorizontal className="w-5 h-5 text-sky-600" />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center hover:bg-red-100 transition-colors"
                  aria-label="YouTube"
                >
                  <Video className="w-5 h-5 text-red-600" />
                </a>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-border/50 h-[220px] bg-secondary/50 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-8 h-8 mx-auto mb-2 text-gold" />
                  <p className="text-sm font-medium">Карта</p>
                  <p className="text-xs mt-1">{siteConfig.address}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}