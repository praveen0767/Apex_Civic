"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ApexContainer, ApexSection } from '../ApexLayout';

const PIPELINE = [
    "DATA",
    "RESEARCH",
    "CONTEXT",
    "INSIGHT",
    "STRATEGY"
];

const RESEARCH_AREAS = [
    "Public Opinion",
    "Constituency Research",
    "Political Landscape",
    "Policy Analysis",
    "Civic Trends"
];

export default function ResearchPreview() {
    return (
        <ApexSection variant="dark" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="1" fill="#FFFFFF" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dotGrid)" />
                </svg>
            </div>

            <ApexContainer className="relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Left: Copy & Pipeline */}
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
                        >
                            Research before reaction.
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-white/70 text-lg leading-relaxed mb-12"
                        >
                            Every Apex engagement begins with rigorous research. We believe civic intelligence and public opinion mapping are the foundations of effective political strategy.
                        </motion.p>
                        
                        {/* Pipeline Visual */}
                        <div className="flex flex-wrap items-center gap-3 mb-12">
                            {PIPELINE.map((step, index) => (
                                <React.Fragment key={step}>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (index * 0.1) }}
                                        className="bg-white/10 px-4 py-2 rounded text-[10px] font-bold text-white tracking-widest border border-white/20"
                                    >
                                        {step}
                                    </motion.div>
                                    {index < PIPELINE.length - 1 && (
                                        <div className="text-white/30 text-lg">→</div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        <Link href="/research" className="btn-primary inline-flex">
                            Explore Our Research
                        </Link>
                    </div>

                    {/* Right: Abstract Content Areas List */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-[#1c2730] border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl"
                    >
                        <h4 className="text-white/50 text-xs font-bold uppercase tracking-widest mb-8">
                            Core Research Domains
                        </h4>
                        <ul className="space-y-6">
                            {RESEARCH_AREAS.map((area, i) => (
                                <li key={area} className="flex items-center gap-4 group">
                                    <div className="w-8 h-[1px] bg-apex-blue/40 group-hover:bg-apex-blue group-hover:w-12 transition-all duration-300" />
                                    <span className="text-white/90 text-lg md:text-xl font-medium group-hover:text-white transition-colors">
                                        {area}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                </div>
            </ApexContainer>
        </ApexSection>
    );
}
