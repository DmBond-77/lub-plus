"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container";
import SocialIcons from "@/components/SocialIcons";
import { siteData } from "@/data/siteData";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const { company, menu } = siteData;

  return (
    <footer
      className="bg-background border-t border-border text-secondary-foreground/90 py-12"
      aria-label="Контактная информация и навигация"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {/* === Column 1: Logo & Info === */}
          <div className="flex flex-col items-start space-y-4">
            <Link
              href="#home"
              scroll={false}
              className="flex items-center gap-3"
            >
              <Image
                src="/images/logo.png"
                alt={company.name}
                width={60}
                height={60}
                className="object-contain"
                loading="lazy"
              />
              <span className="text-primary font-bold text-xl">
                {company.logoText}
              </span>
            </Link>

            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Смазочные материалы{" "}
              <span className="text-primary font-semibold">Lub Plus</span> —
              европейское качество для автомобилей, грузовой и промышленной
              техники.
            </p>

            <SocialIcons className="pt-2" />
          </div>

          {/* === Column 2: Navigation === */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-primary font-semibold uppercase tracking-wide text-sm">
              Навигация
            </h4>
            <nav aria-label="Основное меню">
              <ul className="space-y-2 text-sm">
                {menu.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="hover:text-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* === Column 3: Contacts === */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-primary font-semibold uppercase tracking-wide text-sm">
              Контакты
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone
                  className="text-primary w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${company.phone.replace(/\s+/g, "")}`}
                  className="hover:text-primary transition-colors"
                >
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="text-primary w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin
                  className="text-primary w-4 h-4 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex md:flex-col lg:flex-row ">
                  <div>г. Караганда</div>
                  <div>ул. Ермекова 15</div>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* === Bottom Line === */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-10 pt-6 border-t border-border text-center text-sm text-muted-foreground"
        >
          © {new Date().getFullYear()} {company.name}. Все права защищены.
        </motion.div>
      </Container>
    </footer>
  );
}
