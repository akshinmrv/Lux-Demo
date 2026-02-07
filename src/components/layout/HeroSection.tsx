'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useRef } from 'react';

const HeroScene = dynamic(() => import('@/components/3d/scenes/HeroScene'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-surface-50">
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-16 w-16 rounded-full border border-neutral-200" />
        <motion.div
          className="absolute inset-0 h-16 w-16 rounded-full border-t-2 border-neutral-900"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  ),
});

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const statsVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-surface-50"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface-50 via-surface-100/50 to-surface-50" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #18181B 1px, transparent 1px),
                           linear-gradient(to bottom, #18181B 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* 3D Canvas */}
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <HeroScene />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Left: Text Content */}
            <motion.div
              className="order-2 lg:order-1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Tag */}
              <motion.div variants={itemVariants} className="mb-8">
                <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  <span className="h-px w-8 bg-neutral-300" />
                  Eksklüziv Saat və Zərgərlik
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={itemVariants}
                className="font-display text-5xl font-light leading-[1.1] tracking-tight text-neutral-900 md:text-6xl lg:text-7xl xl:text-8xl"
              >
                Zamanın
                <br />
                <span className="font-medium italic">Sənəti</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="mt-8 max-w-md text-lg font-light leading-relaxed text-neutral-500"
              >
                İsveçrə saatçılıq ənənələri və nəfis zərgərlik sənəti bir arada. Hər bir parça
                nəsillərdən keçən ustalığın və müasir dizaynın harmoniyasıdır.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  type="button"
                  className="btn-luxury"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Kolleksiyaya Bax
                </motion.button>
                <motion.button
                  type="button"
                  className="btn-outline"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  360° Görünüş
                </motion.button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                variants={itemVariants}
                className="mt-16 grid grid-cols-3 gap-8 border-t border-neutral-200 pt-8"
              >
                {[
                  { value: '1847', label: 'İlindən Bəri' },
                  { value: '100%', label: 'Əl İşçiliyi' },
                  { value: '25 İl', label: 'Zəmanət' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={statsVariants}
                    custom={index}
                    className="text-center lg:text-left"
                  >
                    <motion.p
                      className="text-3xl font-light text-neutral-900 lg:text-4xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-neutral-400">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Space for 3D */}
            <div className="order-1 h-[40vh] lg:order-2 lg:h-[70vh]" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
            Kəşf Et
          </span>
          <motion.div className="flex h-10 w-6 items-start justify-center rounded-full border border-neutral-300 p-1.5">
            <motion.div
              className="h-2 w-1 rounded-full bg-neutral-400"
              animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Corner decorations */}
      <div className="absolute right-8 top-8 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="h-20 w-20 rounded-full border border-neutral-200"
        />
      </div>
    </section>
  );
}
