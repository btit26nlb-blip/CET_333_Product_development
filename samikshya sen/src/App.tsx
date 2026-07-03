import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import PageTransition from './components/PageTransition/PageTransition';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ChatbotWidget from './components/ChatbotWidget/ChatbotWidget';
import PrivateRoute from './components/PrivateRoute';
import styles from './App.module.css';

const Home = lazy(() => import('./pages/Home/HomeProfessional'));
const About = lazy(() => import('./pages/About/AboutProfessional'));
const Services = lazy(() => import('./pages/Services/ServicesProfessional'));
const Products = lazy(() => import('./pages/Products/Products'));
const SuccessStories = lazy(() => import('./pages/SuccessStories/SuccessStories'));
const Testimonials = lazy(() => import('./pages/Testimonials/TestimonialsProfessional'));
const Articles = lazy(() => import('./pages/Articles/Articles'));
const ArticleDetail = lazy(() => import('./pages/Articles/ArticleDetail'));
const Events = lazy(() => import('./pages/Events/Events'));
const Gallery = lazy(() => import('./pages/Gallery/Gallery'));
const Contact = lazy(() => import('./pages/Contact/ContactProfessional'));
const PrivacyPolicy = lazy(() => import('./pages/Legal/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/Legal/TermsOfService'));
const DesignDocumentation = lazy(() => import('./pages/Legal/DesignDocumentation'));
const Testing = lazy(() => import('./pages/Legal/Testing'));
const AdminLogin = lazy(() => import('./pages/Admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard'));

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className={styles.appShell}>
      <Toaster />
      {!isAdminRoute && <Navbar />}
      <PageTransition>
        <Suspense fallback={<div className={styles.loader}>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:id" element={<ArticleDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/design-documentation" element={<DesignDocumentation />} />
            <Route path="/testing" element={<Testing />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageTransition>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ChatbotWidget />}
    </div>
  );
}

export default App;
