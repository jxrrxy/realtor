"use client";

import {
  Phone,
  MapPin,
  Camera,
  SendHorizontal,
  Video,
  ArrowUp,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { href: "#about", label: "Обо мне" },
    { href: "#services", label: "Услуги" },
    { href: "#properties", label: "Объекты" },
    { href: "#stories", label: "Истории успеха" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Контакты" },
  ];

  return (
    <footer className="bg-dark text-white">
      {/* Top section */}
      <div className="container-custom pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-bold text-lg">
                {siteConfig.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">{siteConfig.name}</span>
                <span className="text-xs text-gray-400 -mt-1">Эксперт по недвижимости</span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Профессиональная помощь в сделках с недвижимостью по всему
              Казахстану. Честность, прозрачность и полное юридическое
              сопровождение.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-colors"
                aria-label="Instagram"
              >
                <Camera className="w-4 h-4 text-gray-400 hover:text-gold" />
              </a>
              <a
                href={siteConfig.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-colors"
                aria-label="Telegram"
              >
                <SendHorizontal className="w-4 h-4 text-gray-400 hover:text-gold" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-colors"
                aria-label="YouTube"
              >
                <Video className="w-4 h-4 text-gray-400 hover:text-gold" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Навигация
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Услуги
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  Покупка недвижимости
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  Продажа недвижимости
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  Аренда недвижимости
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  Инвестиции
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  Юридическое сопровождение
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Контакты
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-gold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  {siteConfig.phone}
                </a>
              </li>
              {/* Email removed */}
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {siteConfig.name}. Все права защищены.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-gold transition-colors"
          >
            Наверх
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}