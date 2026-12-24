import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '../ui/AnimatedSection';

// 1. Balance: Orbital Gravity System
const BalanceInfographic: React.FC = () => {
  return (
    <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="none">
      <motion.circle
        cx="50"
        cy="50"
        r="10"
        fill="white"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="10"
        stroke="white"
        strokeWidth="1"
        initial={{ scale: 1, opacity: 0.6 }}
        animate={{ scale: 3.5, opacity: 0 }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="10"
        stroke="white"
        strokeWidth="0.75"
        initial={{ scale: 1, opacity: 0.4 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 1.25 }}
      />
      <g transform="translate(50, 50) rotate(45) translate(-50, -50)">
        <ellipse cx="50" cy="50" rx="34" ry="12" stroke="rgba(255, 255, 255, 0.28)" strokeWidth="1" fill="none" />
        <motion.circle
          cx={84}
          cy={50}
          r={3.5}
          fill="white"
          initial={{ cx: 84, cy: 50 }}
          animate={{
            cx: [84, 74, 50, 26, 16, 26, 50, 74, 84],
            cy: [50, 58.5, 62, 58.5, 50, 41.5, 38, 41.5, 50]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </g>
      <g transform="translate(50, 50) rotate(-45) translate(-50, -50)">
        <ellipse cx="50" cy="50" rx="34" ry="12" stroke="rgba(255, 255, 255, 0.28)" strokeWidth="1" fill="none" />
        <motion.circle
          cx={16}
          cy={50}
          r={3.5}
          fill="white"
          initial={{ cx: 16, cy: 50 }}
          animate={{
            cx: [16, 26, 50, 74, 84, 74, 50, 26, 16],
            cy: [50, 58.5, 62, 58.5, 50, 41.5, 38, 41.5, 50]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </g>
    </svg>
  );
};

// 2. Potency: Particle Collider
const PotencyInfographic: React.FC = () => {
  return (
    <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="43" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7" strokeDasharray="2 3" fill="none" />
      <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none" />
      <motion.circle
        cx="50"
        cy="50"
        r="38"
        stroke="white"
        strokeWidth="3"
        fill="none"
        strokeDasharray={238.8}
        initial={{ strokeDashoffset: 238.8 }}
        animate={{ strokeDashoffset: 238.8 - (238.8 * 0.75) }}
        transition={{ duration: 2, ease: "easeOut" }}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <motion.circle
        cx="50"
        cy="50"
        r="14"
        fill="rgba(255, 255, 255, 0.15)"
        stroke="white"
        strokeWidth="1"
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <text x="50" y="53.5" textAnchor="middle" className="font-sans text-[9px] font-bold fill-white tracking-wider">5.0%</text>
      <motion.circle
        cx={50}
        cy={15}
        r={3}
        fill="white"
        initial={{ cx: 50, cy: 15, opacity: 0 }}
        animate={{
          cx: [50, 50],
          cy: [15, 50],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeIn",
          delay: 0
        }}
      />
      <motion.circle
        cx={20}
        cy={68}
        r={3}
        fill="white"
        initial={{ cx: 20, cy: 68, opacity: 0 }}
        animate={{
          cx: [20, 50],
          cy: [68, 50],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeIn",
          delay: 0.5
        }}
      />
      <motion.circle
        cx={80}
        cy={68}
        r={3}
        fill="white"
        initial={{ cx: 80, cy: 68, opacity: 0 }}
        animate={{
          cx: [80, 50],
          cy: [68, 50],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeIn",
          delay: 1.0
        }}
      />
    </svg>
  );
};

// 3. Purity: Molecular Extraction Loop
const PurityInfographic: React.FC = () => {
  return (
    <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="none">
      {/* Subtle outer precision ring */}
      <circle cx="50" cy="50" r="39" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" strokeDasharray="2 3" fill="none" />
      {/* Upper chamber with liquid fill & rim */}
      <rect x="38" y="15" width="24" height="3" rx="1.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1" fill="rgba(255,255,255,0.1)" />
      <rect x="40" y="18" width="20" height="26" rx="5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="rgba(255,255,255,0.06)" />
      <rect x="41.5" y="29" width="17" height="13.5" rx="3" fill="rgba(143,179,255,0.22)" />
      {/* Funnel cone */}
      <path d="M40,43 L48,57 L52,57 L60,43 Z" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="rgba(255,255,255,0.08)" strokeLinejoin="round" />
      {/* Collector dish */}
      <path d="M31,79 L35,86 L65,86 L69,79 Z" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" fill="rgba(255,255,255,0.08)" strokeLinejoin="round" />
      <line x1="27" y1="86" x2="73" y2="86" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />
      <motion.circle
        cx={46}
        cy={39}
        r={1.4}
        fill="white"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: [0, -16], opacity: [0, 0.75, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.2 }}
      />
      <motion.circle
        cx={54}
        cy={36}
        r={1.3}
        fill="#FFE296"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: [0, -14], opacity: [0, 0.8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
      />
      <motion.circle
        cx={50}
        cy={59}
        r={2.8}
        fill="#FFE296"
        initial={{ cy: 59, scale: 0.2, opacity: 0 }}
        animate={{
          cy: [59, 60, 82],
          scale: [0.2, 1.15, 0.75],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          times: [0, 0.35, 1],
          ease: "easeInOut"
        }}
      />
      <motion.ellipse
        cx={50}
        cy={82}
        rx={2}
        ry={0.8}
        stroke="#FFE296"
        strokeWidth="0.9"
        fill="none"
        initial={{ rx: 2, ry: 0.8, opacity: 0 }}
        animate={{
          rx: [2, 13],
          ry: [0.8, 3.2],
          opacity: [0, 0.85, 0]
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          times: [0, 0.55, 1],
          ease: "easeOut",
          delay: 0.8
        }}
      />
    </svg>
  );
};

// 4. Vitality: Cellular Mitochondria Pulse
const VitalityInfographic: React.FC = () => {
  return (
    <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="41" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" strokeDasharray="2 3" fill="none" />
      <circle cx="50" cy="50" r="34" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="rgba(255,255,255,0.03)" />
      {/* Inner soft cellular glow */}
      <motion.ellipse
        cx={50}
        cy={50}
        rx={19}
        ry={11}
        fill="rgba(255,226,150,0.14)"
        initial={{ scale: 0.95, opacity: 0.4 }}
        animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M34,42 C29,47 29,53 34,58 C39,63 61,63 66,58 C71,53 71,47 66,42 C61,37 39,37 34,42 Z"
        stroke="white"
        strokeWidth="1.6"
        fill="rgba(255,255,255,0.08)"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <path
        d="M37,50 Q41,43 45,50 T53,50 T61,50 T64,50"
        stroke="#FFE296"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Floating ATP energy spark */}
      <motion.circle
        cx={68}
        cy={34}
        r={2}
        fill="#FFE296"
        initial={{ opacity: 0.3, scale: 0.8 }}
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx={33}
        cy={68}
        r={1.6}
        fill="#8FB3FF"
        initial={{ opacity: 0.3, scale: 0.8 }}
        animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.8, 1.25, 0.8] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <motion.circle
        cx={50}
        cy={50}
        r={34}
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="0.75"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: 1.3, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.text
        x="42"
        y="40"
        className="fill-white font-sans text-[8px]"
        animate={{
          y: [0, -18],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}
      >
        ✦
      </motion.text>
      <motion.text
        x="55"
        y="43"
        className="fill-white font-sans text-[8px]"
        animate={{
          y: [0, -20],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 2.0, repeat: Infinity, delay: 1.1 }}
      >
        ✦
      </motion.text>
    </svg>
  );
};

export const FourPillars: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const pillars = [
    {
      title: "BALANCE",
      detail: "Daily Cortisol Regulator",
      description: "Quietens the nervous system and restores physical & mental equilibrium.",
      infographic: BalanceInfographic,
      tag: "100% natural",
      metrics: [
        { label: "Cortisol Reduction", value: "27.9%", note: "vs placebo at 60 days" },
        { label: "Stress Score (PSS)", value: "−41%", note: "validated scale improvement" },
        { label: "Serum DHEA-S", value: "+18%", note: "adrenal reserve support" },
      ]
    },
    {
      title: "POTENCY",
      detail: "HPLC Standardized 5%",
      description: "Full-spectrum KSM-66 root-only extract for consistent active strength.",
      infographic: PotencyInfographic,
      tag: "clinically proven",
      metrics: [
        { label: "Withanolides", value: "5.0%", note: "verified by HPLC analysis" },
        { label: "Clinical Trials", value: "70+", note: "independent peer-reviewed studies" },
        { label: "VO₂ Max Boost", value: "+11.9%", note: "athletic endurance support" },
      ]
    },
    {
      title: "PURITY",
      detail: "Clean Label Integrity",
      description: "Absolutely zero synthetic binders, leaf fillers, or coloring agents.",
      infographic: PurityInfographic,
      tag: "zero additives",
      metrics: [
        { label: "Heavy Metals", value: "ND", note: "non-detect on Pb, Cd, Hg, As" },
        { label: "Additives", value: "Zero", note: "no binders, fillers, or dyes" },
        { label: "Cert. Standard", value: "cGMP", note: "ISO-accredited facility audit" },
      ]
    },
    {
      title: "VITALITY",
      detail: "Cellular Energy Reserve",
      description: "Enhances oxygen uptake, muscle recovery, and stamina levels.",
      infographic: VitalityInfographic,
      tag: "piperine enhanced",
      metrics: [
        { label: "Muscle Recovery", value: "−17%", note: "post-exercise soreness score" },
        { label: "Testosterone", value: "+17%", note: "serum level increase" },
        { label: "Piperine Boost", value: "+30%", note: "bioavailability enhancement" },
      ]
    },
  ];

  return (
    <section className="bg-white text-[var(--color-text)] relative py-20 md:py-28 overflow-clip border-b border-[rgba(10, 25, 47,0.15)]">
      <div className="max-w-[var(--max-width)] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header (replicates reference style) */}
        <AnimatedSection className="text-center max-w-xl mx-auto flex flex-col items-center gap-3 mb-16">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--color-navy)]">
            FORMULATION DIRECTIVES
          </span>
          <h2 className="heading-condensed text-4xl md:text-5xl text-[var(--color-heading)] tracking-wide">
            the four pillars
          </h2>
          <p className="font-sans text-xs md:text-sm text-[var(--color-text)] opacity-80 font-light max-w-sm mx-auto leading-relaxed">
            Four targeted biological pathways. Sourced with reverent integrity, verified by clinical analytics.
          </p>
        </AnimatedSection>

        {/* Pillars Circle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 lg:gap-8 justify-items-center">
          {pillars.map((pillar, index) => {
            const InfographicComponent = pillar.infographic;
            return (
              <AnimatedSection
                key={pillar.title}
                delay={index * 0.08}
                className="flex flex-col items-center text-center gap-4 group w-full max-w-[240px]"
              >
                {/* Circular claymorphic frame - reversed: navy background, white content */}
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-105 relative clay-circle-navy-blue">
                  
                  {/* Subtle ring path decoration inside circle */}
                  <svg className="absolute inset-2 text-white/10 animate-spin-slow pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
                  </svg>

                  {/* Animated Infographic inside circle */}
                  <div className="w-28 h-28 md:w-32 md:h-32 z-10 flex items-center justify-center">
                    <InfographicComponent />
                  </div>

                  {/* Decorative circle outline stamp */}
                  <div className="absolute inset-3 rounded-full border border-dashed border-white/20 opacity-50 pointer-events-none" />
                </div>

                {/* Info Text */}
                <div className="flex flex-col items-center gap-1.5 mt-3">
                  <h3 className="heading-condensed text-xl text-[var(--color-heading)] tracking-wider">
                    {pillar.title}
                  </h3>
                  <span className="text-[9px] font-sans font-bold text-[var(--color-navy)] uppercase tracking-widest leading-none block">
                    {pillar.detail}
                  </span>
                  <p className="font-sans text-[0.8rem] text-[var(--color-text)] font-light leading-relaxed max-w-[190px] mt-1 h-16 overflow-hidden">
                    {pillar.description}
                  </p>
                </div>

                {/* Pill CTA Button */}
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="inline-flex items-center gap-1.5 py-2.5 px-6 mt-1 text-[9px] font-bold tracking-widest uppercase cursor-pointer rounded-full bg-[var(--color-navy)] text-white hover:bg-[var(--color-navy-deep)] transition-colors duration-300 select-none focus:outline-none"
                >
                  {openIndex === index
                    ? <><X className="w-3 h-3 stroke-[2.5]" /> close details</>   
                    : <><Check className="w-3 h-3 stroke-[2.5]" /> active target</>  
                  }
                </button>

                {/* Inline Expand Drawer */}
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      key={"drawer-" + pillar.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                      style={{ overflow: "hidden" }}
                      className="w-full"
                    >
                      <div className="mt-1 p-4 rounded-2xl border border-[rgba(10, 25, 47,0.15)] bg-[var(--color-navy-light)] flex flex-col gap-3 text-left">
                        {pillar.metrics.map((m) => (
                          <div key={m.label} className="flex items-start justify-between gap-2">
                            <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-[var(--color-text)] opacity-60 leading-tight mt-0.5">{m.label}</span>
                            <div className="flex flex-col items-end">
                              <span className="font-display text-base font-bold text-[var(--color-navy)] leading-none">{m.value}</span>
                              <span className="font-sans text-[8px] text-[var(--color-text)] opacity-50 leading-tight text-right mt-0.5">{m.note}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Sub-label link */}
                <span className="text-[8px] font-sans font-bold tracking-widest text-[var(--color-text)] opacity-50 uppercase hover:text-[var(--color-navy)] transition-colors cursor-pointer">
                  {pillar.tag}
                </span>

              </AnimatedSection>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FourPillars;
