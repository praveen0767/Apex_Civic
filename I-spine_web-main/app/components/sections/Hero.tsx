"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-center pt-32 pb-24 overflow-hidden bg-white">
            
            {/* 1. CIVIC TOPOGRAPHY BACKGROUND (Abstract SVG) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
                <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F3F8FC" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    {/* Abstract contoured lines representing civic topography */}
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.15 }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                        d="M -100,500 Q 300,700 800,400 T 1600,600"
                        fill="none"
                        stroke="#5B9BD5"
                        strokeWidth="2"
                    />
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.1 }}
                        transition={{ duration: 4, ease: "easeInOut", delay: 0.5 }}
                        d="M -100,600 Q 400,900 900,500 T 1800,800"
                        fill="none"
                        stroke="#245B85"
                        strokeWidth="1"
                    />
                    {/* Intersection nodes */}
                    <circle cx="800" cy="400" r="4" fill="#5B9BD5" opacity="0.3" />
                    <circle cx="900" cy="500" r="3" fill="#245B85" opacity="0.2" />
                </svg>
                {/* Subtle gradient overlay to soften the grid */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white opacity-80" />
            </div>

            {/* 2. MAIN CONTENT */}
            <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="max-w-4xl">
                    
                    {/* Eyebrow */}
                    <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex items-center gap-4 mb-8"
                    >
                        <div className="w-10 h-[2px] bg-apex-blue" />
                        <span className="text-xs font-bold uppercase tracking-widest text-apex-deep">
                            APEX CIVIC CONSULTING
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-apex-deep leading-[1.05] tracking-tight mb-8"
                    >
                        Strategy informed by<br className="hidden md:block" /> how society moves.
                    </motion.h1>

                    {/* Supporting Text */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="text-lg md:text-2xl text-apex-charcoal/70 leading-relaxed max-w-2xl mb-12"
                    >
                        We navigate complex civic and political environments. Apex transforms structured research into principled strategy and precise execution.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-5"
                    >
                        <Link href="/contact" className="btn-primary text-center">
                            Work With Us
                        </Link>
                        <Link href="/our-approach" className="btn-outline text-center">
                            Explore Our Approach
                        </Link>
                    </motion.div>

                </div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute bottom-10 left-5 sm:left-8 lg:left-12 flex flex-col items-center gap-3 z-10"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-apex-blue/50 to-transparent" />
                <span className="text-[10px] uppercase tracking-widest text-apex-charcoal/40 font-semibold rotate-90 translate-y-6">
                    Scroll
                </span>
            </motion.div>

        </section>
    );
}