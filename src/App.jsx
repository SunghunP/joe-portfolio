import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import PhoAnalysis from './pages/PhoAnalysis';
import CoffeeAnalysis from './pages/CoffeeAnalysis';
import ChurnAnalysis from './pages/ChurnAnalysis';
import PortfolioPdf from './pages/PortfolioPdf';

// The printable portfolio page has no site nav
function SiteNav() {
  return useLocation().pathname === '/print' ? null : <Nav />
}

function App() {
  return (
    <BrowserRouter basename="/joe-portfolio">
      <ScrollToTop />
      <div id="top">
        <SiteNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/pho-restaurant-analysis" element={<PhoAnalysis />} />
          <Route path="/projects/coffee-shop-sales-analysis" element={<CoffeeAnalysis />} />
          <Route path="/projects/customer-churn-analysis" element={<ChurnAnalysis />} />
          <Route path="/print" element={<PortfolioPdf />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;
