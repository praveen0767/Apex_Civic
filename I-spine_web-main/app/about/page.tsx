"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection, SectionHeader, ApexDivider } from '../components/ApexLayout';

const PRINCIPLES = [
    { num: "01", title: "Evidence-led thinking", desc: "Strategy must be built on structured data and rigorous inquiry, not assumption." },
    { num: "02", title: "Context matters", desc: "Local realities, historical precedent, and public sentiment dictate what is possible." },
    { num: "03", title: "People are not abstractions", desc: "Effective engagement requires treating communities with human respect and understanding." },
    { num: "04", title: "Strategy must translate into action", desc: "A plan is only as valuable as its ability to be executed clearly." },
    { num: "05", title: "Communication must create clarity", desc: "Narratives should simplify complexity without sacrificing intellectual honesty." },
    { num: "06", title: "Adaptability is essential", desc: "Political environments are fluid; rigid strategies break while adaptive strategies succeed." }
];

const THINKING_STEPS = ["OBSERVE", "UNDERSTAND", "INTERPRET", "ACT"];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* 1. ABOUT HERO */}
            <ApexSection variant="soft" className="pt-40 pb-24 relative overflow-hidden">
                {/* Subtle visual element: vertical timeline line */}
                <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-apex-blue/10 pointer-events-none" />
                
                <ApexContainer className="relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center justify-center gap-4 mb-8"
                        >
                            <span className="text-xs font-bold uppercase tracking-widest text-apex-deep">
                                APEX CIVIC CONSULTING / ABOUT
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]"
                        >
                            Understanding the forces<br className="hidden md:block" /> behind public decisions.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed max-w-2xl mx-auto"
                        >
                            Apex is an independent civic consulting organisation. We provide research, strategy, and communication advisory to leaders navigating complex political environments.
                        </motion.p>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 2. WHO WE ARE */}
            <ApexSection variant="white" className="py-24 border-b border-apex-soft">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <SectionHeader
                                eyebrow="Who We Are"
                                title="The intersection of strategy and society."
                                description="Apex Civic Consulting approaches complex political and civic environments through structured research, strategic interpretation, and principled communication."
                            />
                        </div>
                        {/* Conceptual Intersection Visual */}
                        <div className="relative bg-[#FAFCFF] rounded-2xl h-80 flex items-center justify-center border border-apex-blue/10 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-apex-blue/5 to-transparent" />
                            <div className="relative z-10 flex flex-col items-center gap-4 text-center p-8">
                                <span className="text-sm font-bold text-apex-deep tracking-widest uppercase">Politics</span>
                                <div className="h-4 w-[1px] bg-apex-blue/40" />
                                <span className="text-sm font-bold text-apex-deep tracking-widest uppercase">Public Policy</span>
                                <div className="h-4 w-[1px] bg-apex-blue/40" />
                                <span className="text-sm font-bold text-apex-deep tracking-widest uppercase">Research</span>
                                <div className="h-4 w-[1px] bg-apex-blue/40" />
                                <span className="text-sm font-bold text-apex-deep tracking-widest uppercase">Communication</span>
                                <div className="h-4 w-[1px] bg-apex-blue/40" />
                                <span className="text-sm font-bold text-apex-deep tracking-widest uppercase">Civic Engagement</span>
                            </div>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 3. HOW WE THINK */}
            <ApexSection variant="dark" className="py-32 relative">
                <ApexContainer>
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <ApexDivider className="mx-auto bg-apex-blue/50 mb-8" />
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Evidence before assumption.</h2>
                        <p className="text-white/70 text-lg">Context before reaction. Strategy before execution. Our intellectual discipline ensures clarity in high-stakes environments.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                        {THINKING_STEPS.map((step, idx) => (
                            <React.Fragment key={step}>
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.15 }}
                                    className="px-6 py-3 border border-white/20 rounded text-sm font-bold text-white tracking-widest uppercase bg-white/5 backdrop-blur-sm"
                                >
                                    {step}
                                </motion.div>
                                {idx < THINKING_STEPS.length - 1 && (
                                    <div className="text-white/30 hidden md:block">→</div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 4. OUR PRINCIPLES */}
            <ApexSection variant="soft" className="py-24">
                <ApexContainer>
                    <SectionHeader
                        eyebrow="Our Principles"
                        title="What guides our work"
                        description="Core tenets that shape every Apex engagement."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-16">
                        {PRINCIPLES.map((principle) => (
                            <div key={principle.num} className="flex flex-col border-t border-apex-blue/20 pt-6">
                                <span className="text-apex-blue font-mono text-sm mb-4">{principle.num}</span>
                                <h3 className="text-xl font-bold text-apex-deep mb-3">{principle.title}</h3>
                                <p className="text-apex-charcoal/70 text-sm leading-relaxed">{principle.desc}</p>
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 5. OUR PERSPECTIVE */}
            <ApexSection variant="white" className="py-24 border-y border-apex-soft relative overflow-hidden">
                {/* SVG Network Background */}
                <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20%" cy="30%" r="200" fill="none" stroke="#202B33" strokeWidth="2"/>
                        <circle cx="80%" cy="70%" r="300" fill="none" stroke="#5B9BD5" strokeWidth="2"/>
                        <line x1="20%" y1="30%" x2="80%" y2="70%" stroke="#202B33" strokeWidth="1"/>
                    </svg>
                </div>

                <ApexContainer className="relative z-10">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">Environments are interconnected.</h2>
                        <p className="text-apex-charcoal/70 text-lg leading-relaxed">
                            Political and civic realities are never defined by isolated events. They are continuously shaped by a network of structural and human forces. We map these relationships.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                        {['People', 'Institutions', 'Policy', 'Narratives', 'Local Realities', 'Public Sentiment', 'Media', 'Community Networks'].map((node) => (
                            <div key={node} className="px-5 py-2 rounded-full border border-apex-blue/20 bg-[#F3F8FC] text-apex-deep text-sm font-medium">
                                {node}
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 6. CTA */}
            <ApexSection variant="white" className="py-32">
                <ApexContainer>
                    <div className="text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-apex-deep mb-8 tracking-tight">Let&apos;s work through the complexity.</h2>
                        <Link href="/contact" className="btn-primary inline-flex">
                            Work With Us
                        </Link>
                    </div>
                </ApexContainer>
            </ApexSection>

            <Footer />
        </main>
    );
}
