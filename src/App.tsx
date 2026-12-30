import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTitle from './components/PageTitle';
import ScrollToTop from './components/ScrollToTop';
import Chatbot from './components/Chatbot';
import CommandPalette from './components/CommandPalette';

// Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col min-h-screen">
      <PageTitle />
      <ScrollToTop />
      <Navbar onSearch={openSearch} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
    </MotionConfig>
  );
}


