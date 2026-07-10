import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShieldCheck, Leaf, Award, Factory, ChevronDown, Quote, Star,
} from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import Button from '../components/Button.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProductCard from '../components/ProductCard.jsx'
import NewsCard from '../components/NewsCard.jsx'
import StatCounter from '../components/StatCounter.jsx'
import LazyImage from '../components/LazyImage.jsx'

import products from '../data/products.json'
import news from '../data/news.json'
import gallery from '../data/gallery.json'
import partners from '../data/partners.json'
import timeline from '../data/timeline.json'
import testimonials from '../data/testimonials.json'

const heroImages = [
  'https://images.unsplash.com/photo-1444210971048-6130cf0c46cf?w=1920&q=80',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80',
  'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&q=80',
];

const highlights = [
  { icon: ShieldCheck, titleId: 'Kualitas Terjamin', titleEn: 'Guaranteed Quality', descId: 'Setiap produk melalui standar kontrol kualitas yang ketat.', descEn: 'Every product undergoes strict quality control standards.' },
  { icon: Leaf, titleId: 'Bahan Baku Pilihan', titleEn: 'Selected Raw Materials', descId: 'Bekerja sama langsung dengan petani tembakau dan cengkeh terbaik.', descEn: 'Working directly with the best tobacco and clove farmers.' },
  { icon: Factory, titleId: 'Teknologi Modern', titleEn: 'Modern Technology', descId: 'Fasilitas produksi dengan teknologi mutakhir dan efisien.', descEn: 'Production facilities with cutting-edge, efficient technology.' },
  { icon: Award, titleId: 'Diakui Industri', titleEn: 'Industry Recognized', descId: 'Meraih berbagai penghargaan nasional dan internasional.', descEn: 'Recipient of numerous national and international awards.' },
];

export default function Home() {
  const { lang, t } = useLanguage()

  return (
    <div>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <LazyImage
            src={heroImages[0]}
            alt="Hero"
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
        </div>

        <div className="relative z-10 container-x pb-24 md:pb-32 w-full">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block text-gold-300 uppercase tracking-[0.3em] text-xs md:text-sm font-semibold mb-6"
          >
            {t('hero.tagline')}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-white font-bold leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl"
          >
            {t('hero.title1')}<br />
            <span className="text-gradient-gold">{t('hero.title2')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-ink-200 max-w-xl mt-6 text-base md:text-lg leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <Button to="/products" variant="gold">{t('hero.cta1')}</Button>
            <Button to="/about" variant="outlineLight">{t('hero.cta2')}</Button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 right-8 md:right-20 z-10 hidden sm:flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-[10px] tracking-widest uppercase rotate-90 origin-center translate-y-3">{t('hero.scroll')}</span>
          <ChevronDown size={18} />
        </motion.div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag={t('home.highlightTag')} title={t('home.highlightTitle')} align="center" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-hover p-8 rounded-2xl border border-ink-100 bg-ink-50/50"
              >
                <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mb-6">
                  <h.icon className="text-ink-900" size={24} />
                </div>
                <h3 className="font-semibold text-lg text-ink-900 mb-2">{lang === 'id' ? h.titleId : h.titleEn}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{lang === 'id' ? h.descId : h.descEn}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section-y bg-ink-50">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <SectionTitle tag={t('home.productTag')} title={t('home.productTitle')} />
            <Button to="/products" variant="outline">{t('common.viewAll')}</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* FACTORY PREVIEW */}
      <section className="relative section-y bg-ink-950 overflow-hidden">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle tag={t('home.factoryTag')} title={t('home.factoryTitle')} desc={t('home.factoryDesc')} light />
            <Button to="/about" variant="gold">{t('common.learnMore')}</Button>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <LazyImage src="https://picsum.photos/seed/factoryhome1/600/750" wrapperClassName="rounded-2xl col-span-1 row-span-2" className="w-full h-full object-cover" />
            <LazyImage src="https://picsum.photos/seed/factoryhome2/600/360" wrapperClassName="rounded-2xl" className="w-full h-full object-cover" />
            <LazyImage src="https://picsum.photos/seed/factoryhome3/600/360" wrapperClassName="rounded-2xl" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag={t('home.timelineTag')} title={t('home.timelineTitle')} align="center" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink-200 md:-translate-x-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex items-start md:items-center gap-6 mb-10 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto md:text-right md:flex-row-reverse'}`}
              >
                <div className="absolute left-4 md:left-auto md:static -translate-x-1/2 md:translate-x-0 w-3 h-3 rounded-full bg-gold-500 ring-4 ring-gold-100 shrink-0" />
                <div className="pl-10 md:pl-0">
                  <span className="text-gold-600 font-bold text-xl">{item.year}</span>
                  <p className="text-ink-600 text-sm mt-1 leading-relaxed">{item[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-y bg-ink-900 relative overflow-hidden">
        <div className="container-x relative z-10">
          <SectionTitle tag={t('home.statsTag')} title={t('home.statsTitle')} align="center" light />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCounter value={1952} label={lang === 'id' ? 'Tahun Berdiri' : 'Founded Year'} />
            <StatCounter value={8500} suffix="+" label={lang === 'id' ? 'Karyawan' : 'Employees'} />
            <StatCounter value={15} suffix="+" label={lang === 'id' ? 'Negara Ekspor' : 'Export Countries'} />
            <StatCounter value={2} suffix=" M" label={lang === 'id' ? 'Batang / Tahun' : 'Sticks / Year'} />
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <SectionTitle tag={t('home.galleryTag')} title={t('home.galleryTitle')} />
            <Button to="/gallery" variant="outline">{t('common.viewAll')}</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.slice(0, 8).map((g) => (
              <LazyImage key={g.id} src={g.image} alt={g.caption[lang]} wrapperClassName="rounded-xl aspect-square" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section-y bg-ink-50">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <SectionTitle tag={t('home.newsTag')} title={t('home.newsTitle')} />
            <Button to="/news" variant="outline">{t('common.viewAll')}</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.slice(0, 3).map((n) => <NewsCard key={n.id} article={n} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag={t('home.testimonialTag')} title={t('home.testimonialTitle')} align="center" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((tst, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-ink-50 border border-ink-100 relative"
              >
                <Quote className="text-gold-300 mb-4" size={32} />
                <p className="text-ink-700 italic leading-relaxed mb-6">"{tst.quote[lang]}"</p>
                <div className="flex items-center gap-3">
                  <LazyImage src={tst.photo} wrapperClassName="w-12 h-12 rounded-full" className="w-full h-full object-cover" />
                  <div>
                    <p className="font-semibold text-ink-900 text-sm">{tst.name}</p>
                    <p className="text-xs text-ink-500">{tst.role[lang]}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-4">
                  {[...Array(5)].map((_, s) => <Star key={s} size={14} className="text-gold-500 fill-gold-500" />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="section-y bg-ink-50">
        <div className="container-x">
          <SectionTitle tag={t('home.partnerTag')} title={t('home.partnerTitle')} align="center" />
          <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
            {partners.map((p) => (
              <div key={p.id} className="bg-white rounded-xl p-6 flex items-center justify-center border border-ink-100 grayscale hover:grayscale-0 transition-all duration-500">
                <img src={p.logo} alt={p.name} className="max-h-10 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-y bg-ink-950 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <LazyImage src="https://images.unsplash.com/photo-1531325082299-100dbc31a9e5?w=1600&q=80" wrapperClassName="w-full h-full" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container-x text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t('home.ctaTitle')}</h2>
          <p className="text-ink-300 mb-10 text-lg">{t('home.ctaDesc')}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="gold">{t('home.ctaButton')}</Button>
            <Button to="/career" variant="outlineLight">{t('nav.career')}</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
