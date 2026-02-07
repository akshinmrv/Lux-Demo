'use client';

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ShoppingBag, Search, User, ArrowRight, Heart } from 'lucide-react';

const navLinks = [
  { href: '/watches', label: 'Saatlar' },
  { href: '/jewelry', label: 'Zərgərlik' },
  { href: '/collections', label: 'Kolleksiyalar' },
  { href: '/bespoke', label: 'Fərdi Sifariş' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      {/* Background */}
      <motion.div
        className="absolute inset-0 border-b"
        initial={false}
        animate={{
          backgroundColor: isScrolled ? 'rgba(250, 250, 250, 0.95)' : 'rgba(250, 250, 250, 0)',
          borderColor: isScrolled ? 'rgba(228, 228, 231, 1)' : 'rgba(228, 228, 231, 0)',
          backdropFilter: isScrolled ? 'blur(20px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="relative z-10">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ opacity: 0.7 }}
            transition={{ duration: 0.2 }}
          >
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-neutral-900">
              LUXE
            </span>
            <span className="ml-1 hidden border-l border-neutral-300 pl-2 text-[10px] font-medium uppercase tracking-wider text-neutral-400 sm:inline-block">
              Est. 1847
            </span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                href={link.href}
                className="group relative py-2 text-[13px] font-medium uppercase tracking-[0.1em] text-neutral-600 transition-colors hover:text-neutral-900"
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-neutral-900"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <motion.button
            type="button"
            className="relative text-neutral-500 transition-colors hover:text-neutral-900"
            aria-label="Axtarış"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </motion.button>

          <motion.button
            type="button"
            className="hidden text-neutral-500 transition-colors hover:text-neutral-900 sm:block"
            aria-label="İstək Siyahısı"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </motion.button>

          <motion.button
            type="button"
            className="hidden text-neutral-500 transition-colors hover:text-neutral-900 sm:block"
            aria-label="Hesab"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </motion.button>

          <motion.button
            type="button"
            className="relative text-neutral-500 transition-colors hover:text-neutral-900"
            aria-label="Səbət"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <motion.span
              className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-[9px] font-semibold text-white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 500 }}
            >
              0
            </motion.span>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            type="button"
            className="ml-2 text-neutral-900 lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menyu"
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-surface-50/98 absolute left-0 right-0 top-full overflow-hidden border-b border-neutral-200 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              className="flex flex-col px-6 py-10"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.07 } },
                closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
              }}
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -20 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between border-b border-neutral-100 py-4 text-2xl font-light text-neutral-900"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                    <ArrowRight className="h-5 w-5 text-neutral-400 transition-transform group-hover:translate-x-2" />
                  </Link>
                </motion.div>
              ))}

              <motion.div
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 20 },
                }}
                className="mt-8 border-t border-neutral-200 pt-8"
              >
                <div className="mb-6 flex items-center gap-4">
                  <button type="button" className="flex items-center gap-2 text-neutral-600">
                    <Heart className="h-5 w-5" strokeWidth={1.5} />
                    <span className="text-sm">İstək Siyahısı</span>
                  </button>
                  <button type="button" className="flex items-center gap-2 text-neutral-600">
                    <User className="h-5 w-5" strokeWidth={1.5} />
                    <span className="text-sm">Hesab</span>
                  </button>
                </div>
                <button
                  type="button"
                  className="btn-luxury w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Əlaqə Saxla
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
