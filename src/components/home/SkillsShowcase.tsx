'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, Sparkles, Filter } from 'lucide-react';
import { skillsData, skillCategories } from '@/data/skills';
import SkillCard from '@/components/home/SkillCard';
import { SlidingFilterTabs } from '@/components/animations/MotionPrimitives';

export default function SkillsShowcase() {
  // Default to AI, Models and Frameworks on Home to anchor primary identity
  const [selectedCategory, setSelectedCategory] = useState<string>('ai-models-tools');

  // Search results link to /?tools=backend#tools and so on.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('tools');
    if (skillCategories.some((category) => category.id === wanted)) setSelectedCategory(wanted!);
  }, []);

  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="tools" className="wrap space-y-7 py-20 sm:py-28">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-soft/40 border border-accent-soft/50 text-sm font-semibold text-ink-primary">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="title-lg">
            Tools, Models and Technologies
          </h2>
          <p className="text-lg text-ink-muted">
            The deep learning frameworks, transformer architectures, programming languages, and backend engines I work with.
          </p>
        </div>

        {/* Counter Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-surface-border text-sm text-ink-primary shrink-0 self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-accent-primary" />
          <span>{filteredSkills.length} of {skillsData.length} Tools</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <SlidingFilterTabs
        items={skillCategories}
        selectedId={selectedCategory}
        onSelect={setSelectedCategory}
        layoutPrefix="skills-filter"
        prefixNode={
          <span className="text-sm font-semibold text-ink-subtle flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3" /> Filter:
          </span>
        }
      />

      {/* Robust Animated Skills Grid */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 8, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.99 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
        >
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
