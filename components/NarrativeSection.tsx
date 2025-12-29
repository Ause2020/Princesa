import React from 'react';
import { motion } from 'framer-motion';
import { SectionContent } from '../types';

interface NarrativeSectionProps {
  content: SectionContent;
  isLast?: boolean;
}

const NarrativeSection: React.FC<NarrativeSectionProps> = ({ content, isLast }) => {
  return (
    <section className={`min-h-[80vh] flex flex-col justify-center px-6 md:px-20 lg:px-40 py-20 ${isLast ? 'pb-32' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`max-w-2xl ${
          content.alignment === 'center' ? 'mx-auto text-center' : 
          content.alignment === 'right' ? 'ml-auto text-right' : 'mr-auto text-left'
        }`}
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink mb-10 tracking-wide font-light italic">
          {content.title}
        </h2>
        
        <div className="space-y-6">
          {content.body.map((paragraph, idx) => (
            <p key={idx} className="font-sans text-lg md:text-xl leading-relaxed text-ink/80 font-light">
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default NarrativeSection;