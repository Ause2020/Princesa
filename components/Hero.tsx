import React from 'react';
import { motion } from 'framer-motion';
import { ALBUM_TITLE, ALBUM_SUBTITLE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full max-w-md aspect-square bg-warmYellow/30 mb-12 shadow-2xl shadow-warmYellow/30 relative overflow-hidden group"
      >
        {/* Album Cover */}
        <img 
            src="/cubierta/20251218_1435_Luz Hogareña Serenidad_simple_compose_01kcs8f2gzfwp854kaet5vh217.png" 
            alt="Princesa de Piel Tostada - Album Cover" 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 border-[1px] border-white/30 m-4 pointer-events-none"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="font-serif text-5xl md:text-7xl text-ink mb-3 tracking-tight">
          {ALBUM_TITLE}
        </h1>
        <p className="font-serif text-xl md:text-2xl text-ink/70 italic mb-4">
          Un disco sobre la luz que irradias
        </p>
        <p className="font-sans text-lg md:text-xl text-warmYellow/90 tracking-widest uppercase font-light">
          {ALBUM_SUBTITLE}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-ink/0 via-ink/30 to-ink/0"></div>
      </motion.div>
    </section>
  );
};

export default Hero;