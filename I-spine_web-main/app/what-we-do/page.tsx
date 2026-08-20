"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection, SectionHeader, ApexBadge } from '../components/ApexLayout';
import { ArrowRight } from 'lucide-react';

const CAPABILITIES = [
    {
        num: "01",
        title: "Political Strategy",
        desc: "Understanding political environments, stakeholders, and decision dynamics to develop structured strategic direction.",
        areas: ['Political Landscape Analysis', 'Stakeholder Mapping', 'Strategic Positioning', 'Campaign Planning']
    },
    {
        num: "02",
        title: "Public Policy & Governance",
        desc: "Research-led policy analysis, institutional advisory, and governance structuring for public and civic organizations.",
        areas: ['Policy Research', 'Governance Analysis', 'Legislative Strategy', 'Regulatory Engagement']
    },
    {
        num: "03",
        title: "Civic Research & Public Opinion",
        desc: "Structured intelligence to accurately map public sentiment, community needs, and demographic shifts.",
        areas: ['Constituency Research', 'Sentiment Mapping', 'Quantitative Surveys', 'Qualitative Inquiry']
    },
    {
        num: "04",
        title: "Political Communications",
        desc: "Narrative strategy, precise message development, and media engagement for political leaders and campaigns.",
        areas: ['Narrative Strategy', 'Message Development', 'Crisis Communications', 'Public Affairs']
    },
    {
        num: "05",
        title: "Digital & Community Engagement",
        desc: "Connecting leaders directly with citizens through structured digital strategy and community organizing platforms.",
        areas: ['Digital Strategy', 'Information Architecture', 'Content Strategy', 'Online Organizing']
    },
    {
        num: "06",
        title: "Grassroots Strategy & Engagement",
        desc: "Ground-level mobilization, translating high-level strategy into localized constituency engagement.",
        areas: ['Field Strategy', 'Volunteer Mobilization', 'Local Outreach', 'Constituency Engagement']
    }
];

const FLOW = ["RESEARCH", "STRATEGY", "POLICY", "COMMUNICATION", "ENGAGEMENT", "ACTION"];

export default function WhatWeDoPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* 1. HERO */}
            <ApexSection variant="white" className="pt-40 pb-20 border-b border-apex-soft">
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
                                APEX CIVIC CONSULTING / CAPABILITIES
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]"
                        >
                            From complex environments<br className="hidden md:block" /> to clear strategic action.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed mb-12 max-w-2xl"
                        >
                            Apex integrates research, strategic thinking, policy analysis, and communication to deliver structured solutions for civic and political challenges.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <a href="#capabilities" className="btn-primary inline-flex">
                                Explore Our Capabilities
                            </a>
                        </motion.div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 2. CAPABILITY ARCHITECTURE */}
            <ApexSection variant="soft" className="py-24 relative overflow-hidden" id="capabilities">
                {/* Abstract directional lines */}
                <div className="absolute top-0 right-0 bottom-0 w-1/3 opacity-20 pointer-events-none hidden lg:block">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <path d="M 100,0 L 100,1000" stroke="#5B9BD5" strokeWidth="1" strokeDasharray="4 4" />
                        <path d="M 200,0 L 200,1000" stroke="#245B85" strokeWidth="1" />
                        <path d="M 0,200 L 400,200" stroke="#5B9BD5" strokeWidth="1" strokeDasharray="4 4" />
                    </svg>
                </div>

                <ApexContainer className="relative z-10">
                    <SectionHeader
                        eyebrow="Our Practices"
                        title="Six Interconnected Capabilities"
                        description="Methodologies developed to bring clarity and structure to the public sector."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 mt-16">
                        {CAPABILITIES.map((cap, i) => (
                            <motion.div 
                                key={cap.num}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="group bg-white border border-apex-soft p-8 md:p-10 rounded-xl hover:shadow-lg hover:border-apex-blue/30 transition-all duration-300 flex flex-col"
                            >
                                <div className="flex items-baseline gap-4 mb-6">
                                    <span className="text-apex-blue font-mono text-xl">{cap.num}</span>
                                    <h3 className="text-2xl font-bold text-apex-deep">{cap.title}</h3>
                                </div>
                                
                                <p className="text-apex-charcoal/70 leading-relaxed mb-8">
                                    {cap.desc}
                                </p>
                                
                                <div className="mt-auto">
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-apex-charcoal/40 mb-4">
                                        Core Focus Areas
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {cap.areas.map(area => (
                                            <span key={area} className="px-3 py-1 bg-[#F3F8FC] border border-apex-blue/10 rounded text-xs font-medium text-apex-deep">
                                                {area}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 3. DEEPER CAPABILITY INTERSECTION */}
            <ApexSection variant="dark" className="py-32">
                <ApexContainer>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Capabilities that reinforce each other.</h2>
                        <p className="text-white/60 text-lg leading-relaxed">
                            Apex is not a collection of disconnected services. Our strength lies in how research informs policy, how policy shapes strategy, and how strategy directs communication and engagement.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 overflow-x-auto pb-4">
                        {FLOW.map((node, idx) => (
                            <React.Fragment key={node}>
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="px-6 py-4 bg-white/5 border border-white/10 rounded-lg shrink-0 text-center flex-1 w-full md:w-auto"
                                >
                                    <span className="text-xs font-bold uppercase tracking-widest text-white/90">{node}</span>
                                </motion.div>
                                {idx < FLOW.length - 1 && (
                                    <div className="text-apex-blue rotate-90 md:rotate-0">
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 4. RESEARCH CONNECTION */}
            <ApexSection variant="white" className="py-24 border-b border-apex-soft">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="w-10 h-[2px] bg-apex-blue mb-6" />
                            <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">Good strategy begins with understanding.</h2>
                            <p className="text-apex-charcoal/70 text-lg leading-relaxed mb-8">
                                We believe that public sentiment, constituency realities, and the broader political landscape must be rigorously understood before taking action. Research is our foundation.
                            </p>
                            <Link href="/research" className="btn-outline inline-flex">
                                Explore Our Research
                            </Link>
                        </div>
                        <div className="bg-[#FAFCFF] p-8 md:p-12 rounded-2xl border border-apex-blue/10 relative overflow-hidden">
                            {/* Abstract Graphic */}
                            <svg className="absolute -right-10 -bottom-10 w-64 h-64 opacity-10 text-apex-blue" fill="currentColor" viewBox="0 0 100 100">
                                <path d="M0,50 A50,50 0 1,1 100,50 A50,50 0 1,1 0,50" strokeWidth="2" fill="none" stroke="currentColor"/>
                                <path d="M25,50 A25,25 0 1,1 75,50 A25,25 0 1,1 25,50" strokeWidth="2" fill="none" stroke="currentColor"/>
                                <line x1="0" y1="50" x2="100" y2="50" strokeWidth="2" stroke="currentColor"/>
                                <line x1="50" y1="0" x2="50" y2="100" strokeWidth="2" stroke="currentColor"/>
                            </svg>
                            <ul className="space-y-6 relative z-10">
                                <li className="font-medium text-apex-deep">Public Sentiment Mapping</li>
                                <li className="font-medium text-apex-deep">Constituency Understanding</li>
                                <li className="font-medium text-apex-deep">Political Landscape Analysis</li>
                                <li className="font-medium text-apex-deep">Policy Context Briefings</li>
                            </ul>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 5. ENGAGEMENT MODEL */}
            <ApexSection variant="soft" className="py-24">
                <ApexContainer>
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">How we engage.</h2>
                        <p className="text-apex-charcoal/70 text-lg leading-relaxed">
                            Clients partner with Apex based on their specific requirements. Our engagements are structured to provide precise value where it is needed most.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="p-8 bg-white border border-apex-blue/10 rounded-xl shadow-sm">
                            <h3 className="text-xl font-bold text-apex-deep mb-3">Targeted Advisory</h3>
                            <p className="text-sm text-apex-charcoal/70">Engagements focused on a specific strategic challenge, a standalone research requirement, or an isolated communication hurdle.</p>
                        </div>
                        <div className="p-8 bg-white border border-apex-blue/10 rounded-xl shadow-sm">
                            <h3 className="text-xl font-bold text-apex-deep mb-3">Comprehensive Programmes</h3>
                            <p className="text-sm text-apex-charcoal/70">Broader political or civic campaigns requiring integrated research, long-term strategy, and full-scale execution.</p>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 6. FINAL CTA */}
            <ApexSection variant="white" className="py-32">
                <ApexContainer>
                    <div className="text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-apex-deep mb-8 tracking-tight">Complex challenge?<br />Let&apos;s understand it first.</h2>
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
