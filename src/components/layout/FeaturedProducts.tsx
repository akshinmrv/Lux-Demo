'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

const products = [
  {
    id: '1',
    name: 'Royal Oak Chronograph',
    category: 'Lüks Saatlar',
    price: 24500,
    description: 'İsveçrə mexanizmi, 18K qızıl korpus, safir şüşə',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=90',
    color: 'from-amber-50 to-orange-50',
  },
  {
    id: '2',
    name: 'Əbədiyyət Brilyant Üzük',
    category: 'Nəfis Zərgərlik',
    price: 18900,
    description: '2.5 karat VVS1 brilyant, platin çərçivə',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=90',
    color: 'from-slate-50 to-zinc-100',
  },
  {
    id: '3',
    name: 'Monaco Platin Qol Düymələri',
    category: 'Kişi Aksesuarları',
    price: 4800,
    description: 'Əl işi platin, qara oniks inkrustasiya',
    image: 'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?w=800&q=90',
    color: 'from-neutral-50 to-stone-100',
  },
];

// Product card with scroll reveal and real images
function ProductCard({ product, index }: { product: (typeof products)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <motion.article ref={cardRef} style={{ y, opacity, scale }} className="group cursor-pointer">
      {/* Image Container */}
      <motion.div
        className={`relative mb-8 aspect-[4/5] overflow-hidden bg-gradient-to-br ${product.color}`}
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <motion.div
            className="relative h-full w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </div>

        {/* Subtle overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-black"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.02 }}
          transition={{ duration: 0.3 }}
        />

        {/* Quick view button */}
        <motion.div
          className="absolute bottom-0 left-0 right-0"
          initial={{ y: '100%' }}
          whileHover={{ y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="border-t border-neutral-100 bg-white/95 py-4 text-center backdrop-blur-sm">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-900">
              360° Baxış
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Number indicator */}
        <div className="absolute left-6 top-6">
          <span className="font-display text-6xl font-light text-neutral-900/10">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Premium badge */}
        <div className="absolute right-6 top-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-700 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Stokda
          </span>
        </div>
      </motion.div>

      {/* Product Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.2, duration: 0.6 }}
      >
        {/* Category */}
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
          {product.category}
        </p>

        {/* Name */}
        <h3 className="mb-2 font-display text-2xl font-light text-neutral-900 transition-colors group-hover:text-neutral-600">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mb-5 text-sm font-light leading-relaxed text-neutral-500">
          {product.description}
        </p>

        {/* Price and CTA */}
        <div className="flex items-center justify-between border-t border-neutral-100 pt-5">
          <div>
            <p className="mb-1 text-xs text-neutral-400">Qiymət</p>
            <p className="text-2xl font-light text-neutral-900">
              ${product.price.toLocaleString()}
            </p>
          </div>
          <motion.button
            className="flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Səbətə Əlavə Et
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-32">
      {/* Animated background element */}
      <motion.div
        className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-surface-100/80 to-transparent"
        style={{ y: backgroundY }}
      />

      {/* Top border */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <motion.span
              className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="h-px w-8 bg-neutral-300" />
              Seçilmiş Əsərlər
            </motion.span>
            <h2 className="font-display text-4xl font-light tracking-tight text-neutral-900 md:text-5xl lg:text-6xl">
              Usta Əllərdən
              <br />
              <span className="font-medium italic">Nadir İncilər</span>
            </h2>
            <p className="mt-6 max-w-md text-lg font-light text-neutral-500">
              Hər biri sənətkarlığın zirvəsi olan, limitli seriya kolleksiyamızdan seçmələr.
            </p>
          </div>

          <motion.button
            type="button"
            className="group flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-neutral-600 transition-colors hover:text-neutral-900"
            whileHover={{ x: 4 }}
          >
            Bütün Kolleksiya
            <motion.div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-neutral-200 transition-all group-hover:border-neutral-900 group-hover:bg-neutral-900">
              <ArrowRight className="h-5 w-5 transition-colors group-hover:text-white" />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Products Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-28 text-center"
        >
          <div className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />

          <div className="mx-auto max-w-2xl">
            <h3 className="mb-4 font-display text-3xl font-light text-neutral-900">
              Fərdi Sifariş Xidməti
            </h3>
            <p className="mb-8 leading-relaxed text-neutral-500">
              Xüsusi günləriniz üçün fərdiləşdirilmiş zərgərlik əsərləri sifariş edin. Usta
              zərgərlərimiz sizin ideyalarınızı həyata keçirəcək.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                type="button"
                className="btn-luxury"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Konsultasiya Al
              </motion.button>
              <motion.button
                type="button"
                className="btn-outline"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Kataloqa Bax
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
