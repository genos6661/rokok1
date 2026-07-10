import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Loader from './components/Loader.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'))
const Brands = lazy(() => import('./pages/Brands.jsx'))
const News = lazy(() => import('./pages/News.jsx'))
const ArticleDetail = lazy(() => import('./pages/ArticleDetail.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Career = lazy(() => import('./pages/Career.jsx'))
const BoardOfDirectors = lazy(() => import('./pages/BoardOfDirectors.jsx'))
const PublicInformation = lazy(() => import('./pages/PublicInformation.jsx'))
const CSR = lazy(() => import('./pages/CSR.jsx'))
const Sustainability = lazy(() => import('./pages/Sustainability.jsx'))
const Certification = lazy(() => import('./pages/Certification.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const DownloadCenter = lazy(() => import('./pages/DownloadCenter.jsx'))
const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<ArticleDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/career" element={<Career />} />
          <Route path="/board-of-directors" element={<BoardOfDirectors />} />
          <Route path="/public-information" element={<PublicInformation />} />
          <Route path="/csr" element={<CSR />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/certification" element={<Certification />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/download-center" element={<DownloadCenter />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
