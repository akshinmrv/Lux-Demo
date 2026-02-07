'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const footerLinks = {
  kolleksiyalar: {
    title: 'Kolleksiyalar',
    links: [
      { label: 'Lüks Saatlar', href: '/watches' },
      { label: 'Brilyant Zərgərlik', href: '/jewelry' },
      { label: 'Kişi Aksesuarları', href: '/mens-accessories' },
      { label: 'Qadın Kolleksiyası', href: '/womens-collection' },
      { label: 'Limitli Seriyalar', href: '/limited-editions' },
    ],
  },
  xidmetler: {
    title: 'Xidmətlər',
    links: [
      { label: 'Fərdi Dizayn', href: '/custom-design' },
      { label: 'Saat Təmiri', href: '/watch-repair' },
      { label: 'Zərgərlik Təmiri', href: '/jewelry-repair' },
      { label: 'Qiymətləndirmə', href: '/appraisal' },
      { label: 'Hədiyyə Kartları', href: '/gift-cards' },
    ],
  },
  haqqimizda: {
    title: 'Haqqımızda',
    links: [
      { label: 'Tariximiz', href: '/about' },
      { label: 'Ustalarımız', href: '/craftsmen' },
      { label: 'Sertifikatlar', href: '/certifications' },
      { label: 'Mətbuat', href: '/press' },
      { label: 'Karyera', href: '/careers' },
    ],
  },
};

export function Footer() {
  return (
    <footer className="relative bg-neutral-900 text-white">
      {/* Top gradient line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-16 py-20 lg:grid-cols-12">
          {/* Left: Brand & Contact */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="inline-block">
                <span className="font-display text-3xl font-semibold tracking-[0.2em]">LUXE</span>
              </Link>
              <p className="mt-6 max-w-sm leading-relaxed text-neutral-400">
                1847-ci ildən bəri İsveçrə saatçılıq ənənələri və nəfis zərgərlik sənətinin
                harmoniyasını təqdim edirik. Hər bir əsər əbədiyyətə yazılan bir imzadır.
              </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="mt-10 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="flex items-center gap-4 text-neutral-400">
                <MapPin className="h-5 w-5 text-neutral-500" />
                <span>Nizami küç. 203, Bakı, Azərbaycan</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-400">
                <Phone className="h-5 w-5 text-neutral-500" />
                <span>+994 12 555 00 00</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-400">
                <Mail className="h-5 w-5 text-neutral-500" />
                <span>info@luxe.az</span>
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-neutral-300">
                Yeniliklərdən Xəbərdar Olun
              </p>
              <form className="flex gap-3">
                <input
                  type="email"
                  placeholder="E-poçt ünvanınız"
                  className="flex-1 rounded-none border border-neutral-700 bg-neutral-800/50 px-4 py-3.5 text-sm text-white transition-colors placeholder:text-neutral-500 focus:border-neutral-500 focus:outline-none"
                />
                <motion.button
                  type="submit"
                  className="bg-white px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Abunə Ol
                </motion.button>
              </form>
              <p className="mt-3 text-xs text-neutral-500">
                Abunə olmaqla, eksklüziv təkliflər və yeni kolleksiyalar haqqında məlumat
                alacaqsınız.
              </p>
            </motion.div>
          </div>

          {/* Right: Links */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {Object.entries(footerLinks).map(([key, section], sectionIndex) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * sectionIndex, duration: 0.6 }}
                >
                  <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-3.5">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1 text-sm text-neutral-400 transition-colors hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3 -translate-y-0.5 translate-x-0.5 opacity-0 transition-all group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Trust Badges */}
            <motion.div
              className="mt-12 border-t border-neutral-800 pt-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p className="mb-6 text-xs uppercase tracking-wider text-neutral-500">
                Sertifikatlar və Təminatlar
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {['GIA Sertifikatlı', 'İsveçrə İstehsalı', '100% Orijinal', '25 İl Zəmanət'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-xs text-neutral-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {badge}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-neutral-800" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          <p className="text-sm text-neutral-500">
            © 2024 LUXE Azərbaycan. Bütün hüquqlar qorunur.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {[
              { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
              { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
              { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-neutral-500 transition-colors hover:text-white"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="h-5 w-5" strokeWidth={1.5} />
              </motion.a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Məxfilik Siyasəti
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              İstifadə Şərtləri
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
