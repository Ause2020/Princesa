import React from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import NarrativeSection from './components/NarrativeSection';
import MusicPlayer from './components/MusicPlayer';
import { NARRATIVE_SECTIONS, TRACKS } from './constants';
import { Heart } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="antialiased selection:bg-warmYellow/40">
      {/* Hero Section */}
      <Hero />

      {/* Narrative Sections */}
      <main className="max-w-screen-xl mx-auto">
        {NARRATIVE_SECTIONS.map((section, index) => (
          <NarrativeSection 
            key={section.id} 
            content={section} 
            isLast={index === NARRATIVE_SECTIONS.length - 1}
          />
        ))}

        {/* Music Section */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 lg:px-40 py-20 bg-gradient-to-b from-transparent to-softAqua/20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="w-full"
            >
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl text-ink/80 italic mb-2">La Música</h2>
                    <div className="w-12 h-[1px] bg-warmYellow mx-auto"></div>
                </div>
                <MusicPlayer tracks={TRACKS} />
            </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 text-center">
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center gap-4"
        >
            <Heart size={16} className="text-warmYellow fill-warmYellow" />
            <div className="flex flex-col items-center gap-1">
                <p className="font-sans text-xs tracking-widest text-ink/40 uppercase">
                    Para ti, siempre.
                </p>
                <p className="font-serif text-base text-ink/60 italic mt-1">
                    Feliz Navidad
                </p>
            </div>
        </motion.div>
      </footer>
    </div>
  );
};

export default App;