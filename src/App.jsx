import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import LeadsPage from './pages/LeadsPage';

function getPage() {
  return window.location.pathname === '/leads' ? 'leads' : 'home';
}

export default function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    function onPopState() { setPage(getPage()); }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function navigate(path) {
    window.history.pushState({}, '', path);
    setPage(getPage());
  }

  if (page === 'leads') {
    return (
      <>
        <Header navigate={navigate} />
        <LeadsPage />
      </>
    );
  }

  return (
    <>
      <Header navigate={navigate} />
      <Hero />
      <About />
      <Services />
      <Footer />
    </>
  );
}
