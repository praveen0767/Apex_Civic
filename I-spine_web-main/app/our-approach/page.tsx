"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection, SectionHeader, ApexBadge, ApexDivider } from '../components/ApexLayout';

const METHODOLOGY = [
    { num: "01", title: "Understand", desc: "Start with the question, environment, and specific strategic challenge." },
    { num: "02", title: "Research", desc: "Gather relevant evidence and establish contextual reality." },
    { num: "03", title: "Interpret", desc: "Identify relationships, signals, constraints, and opportunities within the data." },
    { num: "04", title: "Strategise", desc: "Translate structured understanding into clear strategic direction." },
    { num: "05", title: "Activate", desc: "Turn direction into communication, engagement, and decisive action." },
    { num: "06", title: "Learn", desc: "Observe outcomes, incorporate feedback, and adapt to changing conditions." }
];

export default function OurApproachPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* 1. HERO */}
            <ApexSection variant="soft" className="pt-40 pb-24 border-b border-apex-blue/10">
                <ApexContainer>
                    <div className="max-w-4xl">
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center gap-4 mb-8"
                        >
                            <div className="w-10 h-[2px] bg-apex-blue" />
                            <span className="text-xs font-bold uppercase tracking-widest text-apex-deep">
                                APEX CIVIC CONSULTING / METHODOLOGY
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]"
                        >
                            Complex environments require<br className="hidden md:block" /> more than a single answer.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed mb-12 max-w-2xl"
                        >
                            Apex approaches political, civic, and policy challenges by combining contextual understanding, rigorous research, strategic thinking, and disciplined execution.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-5"
                        >
                            <Link href="/contact" className="btn-primary">
                                Start a Conversation
                            </Link>
                            <Link href="/what-we-do" className="btn-outline">
                                Explore What We Do
                            </Link>
                        </motion.div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 2. CORE PRINCIPLE */}
            <ApexSection variant="dark" className="py-32">
                <ApexContainer>
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 mb-8">
                            <span className="text-white text-xs font-bold uppercase tracking-widest px-4">Core Principle</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                            Strategy is not a document.<br className="hidden md:block" /> It is a process of understanding, deciding, and adapting.
                        </h2>
                        <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
                            The political environment is never static. Therefore, the strategy cannot be rigid. We design approaches that establish clear direction while remaining highly responsive to changing realities.
                        </p>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 3. THE APEX APPROACH */}
            <ApexSection variant="white" className="py-24">
                <ApexContainer>
                    <SectionHeader
                        eyebrow="The Apex Approach"
                        title="A strategic operating model."
                        description="A disciplined sequence designed to move from ambiguity to clarity, and from intention to execution."
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                        {METHODOLOGY.map((step, idx) => (
                            <div key={step.num} className="group p-8 rounded-xl border border-apex-soft bg-[#FAFCFF] hover:border-apex-blue/30 transition-all duration-300 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5 text-7xl font-bold text-apex-blue pointer-events-none group-hover:scale-110 transition-transform duration-500">
                                    {step.num}
                                </div>
                                <div className="text-apex-blue font-mono text-sm mb-6">{step.num}</div>
                                <h3 className="text-xl font-bold text-apex-deep mb-3">{step.title}</h3>
                                <p className="text-apex-charcoal/70 text-sm leading-relaxed relative z-10">{step.desc}</p>
                                {/* Subtle progressive line */}
                                <div className="absolute bottom-0 left-0 h-1 bg-apex-blue/10 w-0 group-hover:w-full transition-all duration-500 ease-out" />
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 4. THE WORKING CYCLE */}
            <ApexSection variant="soft" className="py-32 overflow-hidden border-y border-apex-blue/10">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-5">
                            <ApexBadge className="mb-6">Iterative Methodology</ApexBadge>
                            <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">Strategy is an iterative cycle.</h2>
                            <p className="text-apex-charcoal/70 text-lg leading-relaxed mb-8">
                                A linear pipeline suggests that once a plan is made, the work is simply to execute it blindly. In civic strategy, the environment fights back. The cycle must loop to incorporate new learning.
                            </p>
                        </div>
                        <div className="lg:col-span-7 flex justify-center">
                            {/* Abstract SVG Cycle Diagram */}
                            <div className="relative w-full max-w-md aspect-square">
                                <svg width="100%" height="100%" viewBox="0 0 400 400" className="animate-[spin_60s_linear_infinite]">
                                    <circle cx="200" cy="200" r="160" fill="none" stroke="#202B33" strokeOpacity="0.05" strokeWidth="1"/>
                                    <circle cx="200" cy="200" r="120" fill="none" stroke="#5B9BD5" strokeOpacity="0.1" strokeWidth="1"/>
                                    
                                    {/* Curved arrows indicating cycle */}
                                    <path d="M 200,40 A 160,160 0 0,1 360,200" fill="none" stroke="#5B9BD5" strokeWidth="2" strokeDasharray="4 8"/>
                                    <path d="M 360,200 A 160,160 0 0,1 200,360" fill="none" stroke="#245B85" strokeWidth="2" strokeDasharray="4 8"/>
                                    <path d="M 200,360 A 160,160 0 0,1 40,200" fill="none" stroke="#5B9BD5" strokeWidth="2" strokeDasharray="4 8"/>
                                    <path d="M 40,200 A 160,160 0 0,1 200,40" fill="none" stroke="#245B85" strokeWidth="2" strokeDasharray="4 8"/>
                                </svg>
                                
                                {/* Overlay Nodes */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex flex-col gap-6 w-full max-w-[200px]">
                                        {['UNDERSTAND', 'PLAN', 'ACT', 'OBSERVE', 'LEARN'].map((node, i) => (
                                            <div key={node} className="text-center bg-white border border-apex-blue/20 rounded py-2 shadow-sm relative z-10 text-xs font-bold tracking-widest text-apex-deep">
                                                {node}
                                            </div>
                                        ))}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-apex-blue/30 flex items-center justify-center bg-[#F3F8FC]">
                                            <span className="text-apex-blue text-lg leading-none">↺</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 5. RESEARCH -> STRATEGY -> ACTION BRIDGE */}
            <ApexSection variant="dark" className="py-24">
                <ApexContainer>
                    <SectionHeader
                        eyebrow="Integration"
                        title="From understanding to execution."
                        description="How our capabilities connect to drive unified results."
                        className="text-white"
                        align="center"
                    />

                    <div className="mt-16 overflow-x-auto pb-8">
                        <div className="flex flex-col md:flex-row items-stretch justify-center gap-4 min-w-[800px] md:min-w-0 px-4 md:px-0">
                            {[
                                { title: "RESEARCH", desc: "Understand what is happening." },
                                { title: "STRATEGY", desc: "Determine what matters." },
                                { title: "COMMUNICATION", desc: "Make direction understandable." },
                                { title: "ENGAGEMENT", desc: "Connect with communities." },
                                { title: "ACTION", desc: "Move from intention to execution." }
                            ].map((phase, idx, arr) => (
                                <div key={phase.title} className="flex-1 flex flex-col items-center">
                                    <div className="w-full bg-white/5 border border-white/10 p-6 rounded-lg text-center h-full flex flex-col justify-center">
                                        <h4 className="text-white font-bold tracking-widest text-xs mb-3">{phase.title}</h4>
                                        <p className="text-white/50 text-sm leading-tight">{phase.desc}</p>
                                    </div>
                                    {idx < arr.length - 1 && (
                                        <div className="my-2 md:my-0 md:mx-2 text-apex-blue rotate-90 md:rotate-0 flex items-center justify-center w-full md:w-auto h-8 md:h-full">
                                            <span className="md:hidden">↓</span>
                                            <span className="hidden md:inline">→</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center gap-4 mt-12">
                        <Link href="/research" className="px-6 py-3 border border-white/20 rounded text-sm text-white hover:bg-white/5 transition-colors">
                            Explore Research
                        </Link>
                        <Link href="/what-we-do" className="px-6 py-3 bg-white text-apex-deep rounded text-sm font-semibold hover:bg-white/90 transition-colors">
                            Explore Capabilities
                        </Link>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 6. COLLABORATION MODEL */}
            <ApexSection variant="white" className="py-24">
                <ApexContainer>
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">The Collaboration Model</h2>
                        <p className="text-apex-charcoal/70 text-lg leading-relaxed">
                            We do not operate as a black box. The strongest strategies emerge when our analytical capabilities meet the client&apos;s deep contextual knowledge.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
                        {/* Client Brings */}
                        <div className="bg-[#FAFCFF] p-8 rounded-xl border border-apex-blue/10 h-full flex flex-col">
                            <div className="text-xs font-bold uppercase tracking-widest text-apex-blue mb-6">Client Contributes</div>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Strategic Challenge</span></li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Historical Context</span></li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Core Objectives</span></li>
                            </ul>
                        </div>

                        {/* Integration point */}
                        <div className="flex justify-center items-center py-4 md:py-0">
                            <div className="text-center text-apex-blue font-bold text-2xl tracking-widest">
                                <span className="block md:hidden">↓</span>
                                <span className="hidden md:block">+</span>
                            </div>
                        </div>

                        {/* Apex Brings */}
                        <div className="bg-[#FAFCFF] p-8 rounded-xl border border-apex-blue/10 h-full flex flex-col">
                            <div className="text-xs font-bold uppercase tracking-widest text-apex-blue mb-6">Apex Contributes</div>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Rigorous Research</span></li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Structural Analysis</span></li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-apex-deep rounded-full" /><span className="font-medium text-apex-deep">Strategic Direction</span></li>
                            </ul>
                        </div>
                    </div>

                    <div className="max-w-md mx-auto mt-8 bg-apex-deep p-6 rounded-xl text-center shadow-lg relative -top-4 z-10 border-4 border-white">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Together we create</div>
                        <div className="text-white font-bold text-lg">Direction, Action, and Learning.</div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 7. ADAPTATION / FEEDBACK */}
            <ApexSection variant="soft" className="py-24 border-t border-apex-blue/10">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <SectionHeader
                                eyebrow="Continuous Adaptation"
                                title="Responsive strategy in fluid environments."
                                description="A strategy is only relevant if it responds to reality."
                            />
                            <p className="text-apex-charcoal/70 leading-relaxed mb-8">
                                Political and civic environments change rapidly. New issues emerge, sentiment shifts, and opponents react. Our approach ensures that strategic plans are continuously tested against new information, allowing for rapid adaptation without losing overall direction.
                            </p>
                            <div className="flex flex-col gap-3">
                                {['Observe outcomes', 'Learn from engagement', 'Reassess environment', 'Adapt the strategy', 'Act with new clarity'].map((item, idx) => (
                                    <div key={item} className="flex items-center gap-4 p-3 bg-white border border-apex-soft rounded shadow-sm">
                                        <div className="text-xs font-bold text-apex-blue/50 w-6">0{idx + 1}</div>
                                        <span className="text-sm font-semibold text-apex-deep">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Abstract visual of adaptation */}
                        <div className="bg-white rounded-xl border border-apex-soft p-12 flex justify-center items-center shadow-sm h-full min-h-[400px]">
                            <svg width="200" height="200" viewBox="0 0 200 200">
                                <path d="M 50,150 Q 100,50 150,150" fill="none" stroke="#202B33" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="4 4" />
                                <path d="M 50,150 Q 120,80 180,120" fill="none" stroke="#5B9BD5" strokeWidth="3" />
                                <circle cx="50" cy="150" r="6" fill="#245B85" />
                                <circle cx="180" cy="120" r="6" fill="#5B9BD5" />
                                <circle cx="120" cy="115" r="4" fill="#202B33" />
                                <text x="120" y="100" fontSize="10" fill="#202B33" fontWeight="bold" textAnchor="middle">New Information</text>
                            </svg>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 8. FINAL CTA */}
            <ApexSection variant="white" className="py-32 border-t border-apex-soft">
                <ApexContainer>
                    <div className="text-center max-w-3xl mx-auto">
                        <ApexDivider className="mx-auto" />
                        <h2 className="text-3xl md:text-5xl font-bold text-apex-deep mb-6 tracking-tight">
                            Start with the challenge.<br />We&apos;ll start with understanding.
                        </h2>
                        <p className="text-apex-charcoal/70 text-lg mb-10">
                            Discuss your strategic requirements with our consulting team.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-5">
                            <Link href="/contact" className="btn-primary">
                                Work With Us
                            </Link>
                            <Link href="/insights" className="btn-outline">
                                Explore Insights
                            </Link>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            <Footer />
        </main>
    );
}
