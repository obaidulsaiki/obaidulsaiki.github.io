'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { techIconMap } from '@/components/icons/techIconMap';
import { Code2 } from 'lucide-react';
import { SkillItem } from '@/data/skills';

interface SkillCardProps {
  skill: SkillItem;
}

export default function SkillCard({ skill }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = techIconMap[skill.id] || Code2;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative p-3 sm:p-3.5 rounded-2xl bg-white border transition-all duration-200 flex items-center gap-3.5 cursor-pointer overflow-hidden"
      style={{
        borderColor: isHovered ? '#669BBC' : 'transparent',
        
        boxShadow: isHovered
          ? '0 2px 4px rgba(0, 48, 73, 0.05), 0 24px 48px -24px rgba(0, 48, 73, 0.35)'
          : '0 1px 2px rgba(0, 48, 73, 0.05), 0 20px 44px -28px rgba(0, 48, 73, 0.28)',
      }}
    >
      {/* Dynamic Hover Flash Radial Aura */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: 'radial-gradient(ellipse at 30% 50%, rgba(102, 155, 188, 0.35) 0%, transparent 75%)',
        }}
      />

      {/* Authentic Original Brand Logo with Color Reaction */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200 relative z-10"
        style={{
          backgroundColor: isHovered ? '#FDF0D5' : '#FEF6E6',
          borderColor: isHovered ? '#669BBC' : '#EFE0C2',
          transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          
        }}
      >
        <IconComponent size={24} className="shrink-0" />
      </div>

      {/* Modular Content without '&' or paragraphs */}
      <div className="min-w-0 flex-1 space-y-0.5 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <h3
            className="font-bold text-base tracking-tight truncate transition-colors duration-150"
            style={{
              color: '#003049',
            }}
          >
            {skill.name}
          </h3>
          <span className="text-[13px] font-medium px-2 py-0.5 rounded-full bg-canvas/90 text-ink-muted border border-surface-border shrink-0">
            {skill.experience}
          </span>
        </div>

        <p className="truncate text-sm font-medium text-ink-muted">
          {skill.categoryLabel}
        </p>
      </div>
    </motion.div>
  );
}
