import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../Layout.jsx'
import FontLoader from './components/FontLoader'

// Lazy load pages for better performance
const Home = lazy(() => import('../Pages/Home.jsx'))
const Services = lazy(() => import('../Pages/Services.jsx'))
const Portfolio = lazy(() => import('../Pages/Portfolio.jsx'))
const CaseStudies = lazy(() => import('../Pages/CaseStudies.jsx'))
const Resources = lazy(() => import('../Pages/Resources.jsx'))
const BlogPost = lazy(() => import('../Pages/BlogPost.jsx'))



function App() {
  return (
    <>
      <FontLoader />
    <Layout>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<BlogPost />} />
        </Routes>
      </Suspense>
    </Layout>
    </>
  )
}

export default App 