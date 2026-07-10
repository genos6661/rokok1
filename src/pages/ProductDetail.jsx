import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, Download, ShoppingBag, ZoomIn } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from '../components/LazyImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Accordion from '../components/Accordion.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import products from '../data/products.json'
import NotFound from './NotFound.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const product = products.find((p) => String(p.id) === id)
  const [activeImg, setActiveImg] = useState(0)
  const [zoom, setZoom] = useState(false)

  if (!product) return <NotFound />

  const images = [product.image, ...product.gallery]
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const faqItems = product.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }))

  return (
    <div className="pt-32 pb-24">
      <div className="container-x">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-gold-600 mb-10">
          <ChevronLeft size={16} /> {t('productDetail.back')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <div className="relative rounded-2xl overflow-hidden mb-4 cursor-zoom-in" onClick={() => setZoom(!zoom)}>
              <LazyImage
                src={images[activeImg]}
                wrapperClassName="aspect-square"
                className={`w-full h-full object-cover transition-transform duration-500 ${zoom ? 'scale-150' : 'scale-100'}`}
              />
              <div className="absolute bottom-4 right-4 bg-white/90 rounded-full p-2">
                <ZoomIn size={16} className="text-ink-700" />
              </div>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {images.map((img, i) => (
                <button key={i} onClick={() => { setActiveImg(i); setZoom(false); }} className={`rounded-lg overflow-hidden border-2 ${activeImg === i ? 'border-gold-500' : 'border-transparent'}`}>
                  <LazyImage src={img} wrapperClassName="aspect-square" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-gold-600 tracking-widest uppercase mb-2">{product.sku} • {product.category}</p>
            <h1 className="text-3xl md:text-4xl font-bold text-ink-900 mb-4">{product.name}</h1>
            <p className="text-ink-500 leading-relaxed mb-8">{product.description[lang]}</p>

            <div className="mb-8">
              <p className="text-sm font-semibold text-ink-900 mb-3">{t('common.variant')}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <span key={i} className="px-4 py-2 rounded-full border border-ink-200 text-sm text-ink-700">{v}</span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-ink-50 rounded-2xl">
              <div><p className="text-xs text-ink-400 mb-1">{t('common.weight')}</p><p className="font-medium text-ink-900">{product.weight}</p></div>
              <div><p className="text-xs text-ink-400 mb-1">{t('common.sku')}</p><p className="font-medium text-ink-900">{product.sku}</p></div>
              <div><p className="text-xs text-ink-400 mb-1">Panjang</p><p className="font-medium text-ink-900">{product.specification.length}</p></div>
              <div><p className="text-xs text-ink-400 mb-1">Tar/Nikotin</p><p className="font-medium text-ink-900">{product.specification.tarNicotine}</p></div>
            </div>

            <div className="mb-10">
              <p className="text-sm font-semibold text-ink-900 mb-2">{t('common.composition')}</p>
              <p className="text-sm text-ink-500">{product.composition[lang]}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/coming-soon" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm bg-gold-gradient text-ink-900 hover:opacity-90 transition-opacity">
                <ShoppingBag size={16} /> {t('common.buyNow')}
              </Link>
              <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white transition-colors">
                <Download size={16} /> {t('productDetail.downloadBrochure')}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 max-w-3xl">
          <SectionTitle tag="FAQ" title="Product FAQ" />
          <Accordion items={faqItems} />
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <SectionTitle tag="" title={t('common.relatedProduct')} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
