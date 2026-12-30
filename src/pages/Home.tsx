import React from 'react';
import About from '../components/About';
import FeaturedProjects from '../components/FeaturedProjects';
import Hero from '../components/Hero';
import MoreProjects from '../components/MoreProjects';
import Skills from '../components/Skills';
import TryDemos from '../components/TryDemos';

export default function Home() {
  return (
    <div className="pb-20 md:pb-28">
      <Hero />
      <div className="py-3 md:py-6"><FeaturedProjects /></div>
      <TryDemos />
      <div className="py-20 md:py-28"><MoreProjects /></div>
      <About />
      <div className="pt-20 md:pt-28"><Skills /></div>
    </div>
  );
}
