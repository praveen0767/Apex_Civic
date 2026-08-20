"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection, SectionHeader, ApexBadge } from '../components/ApexLayout';
import { articles } from '../data/articles';
import { ArrowRight, Calendar } from 'lucide-react';

const DOMAINS = [
    { num: "01", title: "Public Opinion", desc: "Understanding available signals of public sentiment and attitudes." },
    { num: "02", title: "Political Landscape", desc: "Mapping institutions, stakeholders, issues, and changing political environments." },
    { num: "03", title: "Constituency Context", desc: "Understanding local conditions, concerns, and community dynamics." },
    { num: "04", title: "Policy & Governance", desc: "Examining policy environments, institutional structures, and governance questions." },
    { num: "05", title: "Media Environment", desc: "Understanding how issues, narratives, and public conversations develop across information environments." },
    { num: "06", title: "Civic Trends", desc: "Identifying broader social and civic developments that may affect public environments." }
];

const FRAMEWORK = [
    { num: "01", title: "Frame the Question", desc: "What exactly needs to be understood?" },
    { num: "02", title: "Gather Evidence", desc: "Collect relevant and appropriate information." },
    { num: "03", title: "Establish Context", desc: "Understand geography, institutions, history, and environment." },
    { num: "04", title: "Identify Signals", desc: "Separate meaningful patterns from noise." },
    { num: "05", title: "Interpret", desc: "Convert evidence into structured understanding." },
    { num: "06", title: "Communicate", desc: "Present findings clearly and responsibly." }
];

const OUTPUTS = [
    "Research Briefs",
    "Landscape Assessments",
    "Issue Analysis",
    "Stakeholder Mapping",
    "Public Opinion Analysis",
    "Policy Research",
    "Civic Trend Reports",
    "Strategic Research Notes"
];

export default function ResearchPage() {
    const recentInsights = articles.slice(0, 3);

    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* 1. RESEARCH HERO */}
            <ApexSection variant="soft" className="pt-40 pb-24 relative overflow-hidden">
                <ApexContainer className="relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div 
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center justify-center gap-4 mb-8"
                        >
                            <span className="text-xs font-bold uppercase tracking-widest text-apex-deep">
                                APEX CIVIC CONSULTING / RESEARCH
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]"
                        >
                            Understand the environment<br className="hidden md:block" /> before shaping the strategy.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed max-w-2xl mx-auto mb-12"
                        >
                            Apex approaches complex civic and political environments through structured research, contextual analysis, and evidence-led interpretation.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-5 justify-center"
                        >
                            <Link href="/insights" className="btn-primary text-center">
                                Explore Our Insights
                            </Link>
                            <Link href="/contact" className="btn-outline text-center">
                                Work With Us
                            </Link>
                        </motion.div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 2. RESEARCH PHILOSOPHY */}
            <ApexSection variant="dark" className="py-24">
                <ApexContainer>
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
                            <div>
                                <span className="block text-white/40 text-xs font-bold tracking-widest uppercase mb-2">EVENT</span>
                                <span className="block text-white/30 italic mb-2">is not the same as</span>
                                <span className="block text-white text-xl font-bold">CONTEXT</span>
                            </div>
                            <div>
                                <span className="block text-white/40 text-xs font-bold tracking-widest uppercase mb-2">SIGNAL</span>
                                <span className="block text-white/30 italic mb-2">is not the same as</span>
                                <span className="block text-white text-xl font-bold">INSIGHT</span>
                            </div>
                            <div>
                                <span className="block text-white/40 text-xs font-bold tracking-widest uppercase mb-2">DATA</span>
                                <span className="block text-white/30 italic mb-2">is not automatically</span>
                                <span className="block text-white text-xl font-bold">UNDERSTANDING</span>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-white/70 text-lg leading-relaxed mb-12">
                                Research must connect evidence with context. Data without an environment is just noise. We map the terrain before we attempt to navigate it.
                            </p>
                            
                            {/* Conceptual Framework */}
                            <div className="flex flex-wrap justify-center items-center gap-3">
                                {['DATA', 'CONTEXT', 'INTERPRETATION', 'INSIGHT', 'STRATEGIC UNDERSTANDING'].map((step, idx, arr) => (
                                    <React.Fragment key={step}>
                                        <div className="px-4 py-2 border border-white/20 rounded text-[10px] font-bold text-white tracking-widest uppercase bg-white/5">
                                            {step}
                                        </div>
                                        {idx < arr.length - 1 && <span className="text-white/30 hidden md:inline">→</span>}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 3. WHAT WE STUDY */}
            <ApexSection variant="white" className="py-24">
                <ApexContainer>
                    <SectionHeader
                        eyebrow="What We Study"
                        title="Major Research Domains"
                        description="Our inquiry focuses on aggregate trends, institutional health, and public sentiment."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-16">
                        {DOMAINS.map((domain) => (
                            <div key={domain.num} className="border-t border-apex-blue/20 pt-6 group">
                                <span className="text-apex-blue font-mono text-sm mb-4 block group-hover:translate-x-1 transition-transform">{domain.num}</span>
                                <h3 className="text-xl font-bold text-apex-deep mb-3">{domain.title}</h3>
                                <p className="text-apex-charcoal/70 text-sm leading-relaxed">{domain.desc}</p>
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 4. RESEARCH FRAMEWORK */}
            <ApexSection variant="soft" className="py-24 border-y border-apex-blue/10">
                <ApexContainer>
                    <SectionHeader
                        eyebrow="Methodology"
                        title="A Structured Framework"
                        description="How we approach complex questions to ensure intellectual rigor."
                        align="center"
                    />
                    <div className="max-w-3xl mx-auto mt-16">
                        {FRAMEWORK.map((step, idx) => (
                            <div key={step.num} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center py-6 border-b border-apex-blue/10 last:border-0 group">
                                <span className="text-2xl md:text-3xl font-mono font-bold text-apex-blue/30 group-hover:text-apex-blue transition-colors w-16">{step.num}</span>
                                <div className="flex-1">
                                    <h4 className="text-lg font-bold text-apex-deep mb-1">{step.title}</h4>
                                    <p className="text-apex-charcoal/70 text-sm">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 5. CIVIC LANDSCAPE VISUALIZATION */}
            <ApexSection variant="dark" className="py-32 relative overflow-hidden">
                {/* Conceptual Civic Landscape SVG */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none flex justify-center items-center">
                    <svg width="1200" height="600" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg">
                        {/* Map-like abstract contours */}
                        <path d="M100,500 Q 300,600 500,400 T 900,300" fill="none" stroke="#5B9BD5" strokeWidth="2" strokeDasharray="4 8"/>
                        <path d="M200,550 Q 400,650 600,450 T 1000,350" fill="none" stroke="#245B85" strokeWidth="1"/>
                        <path d="M0,400 Q 200,500 400,300 T 800,200" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeOpacity="0.5"/>
                        
                        {/* Nodes representing interconnected domains */}
                        <circle cx="300" cy="400" r="40" fill="none" stroke="#5B9BD5" strokeWidth="1"/>
                        <circle cx="500" cy="300" r="60" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.5"/>
                        <circle cx="800" cy="400" r="30" fill="none" stroke="#245B85" strokeWidth="2"/>
                        <circle cx="700" cy="200" r="80" fill="none" stroke="#5B9BD5" strokeWidth="0.5" strokeOpacity="0.3"/>
                        
                        {/* Network connecting lines */}
                        <line x1="300" y1="400" x2="500" y2="300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2"/>
                        <line x1="500" y1="300" x2="800" y2="400" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.2"/>
                        <line x1="800" y1="400" x2="700" y2="200" stroke="#5B9BD5" strokeWidth="1" strokeOpacity="0.4"/>
                        <line x1="700" y1="200" x2="300" y2="400" stroke="#245B85" strokeWidth="1" strokeOpacity="0.3"/>
                    </svg>
                </div>

                <ApexContainer className="relative z-10">
                    <div className="max-w-3xl">
                        <ApexBadge className="mb-6 bg-white/10 text-white border-white/20">Illustrative Civic Landscape</ApexBadge>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Complex systems<br/>can be understood.</h2>
                        <p className="text-white/70 text-lg leading-relaxed max-w-xl">
                            We map the relationships between people, institutions, policy, and media to establish a structured view of the civic terrain. Understanding this architecture is the prerequisite for strategic action.
                        </p>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 6. FROM EVIDENCE TO INSIGHT */}
            <ApexSection variant="white" className="py-24 border-b border-apex-soft">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-apex-deep mb-6">From Evidence to Insight</h2>
                            <p className="text-apex-charcoal/70 text-lg leading-relaxed mb-8">
                                The value of research is not simply collecting information. The value is making complex, disparate information understandable and actionable.
                            </p>
                        </div>
                        <div className="bg-[#FAFCFF] p-8 md:p-12 rounded-2xl border border-apex-blue/10">
                            <div className="flex flex-col gap-4">
                                {['RAW INFORMATION', 'STRUCTURED EVIDENCE', 'CONTEXTUAL ANALYSIS', 'PATTERN', 'INSIGHT'].map((step, idx, arr) => (
                                    <div key={step} className="flex flex-col items-center">
                                        <div className="px-6 py-3 bg-white border border-apex-blue/20 rounded-lg shadow-sm text-sm font-bold text-apex-deep tracking-widest w-full text-center">
                                            {step}
                                        </div>
                                        {idx < arr.length - 1 && (
                                            <div className="h-6 w-[2px] bg-apex-blue/30 my-1" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 7. RESEARCH OUTPUTS */}
            <ApexSection variant="soft" className="py-24">
                <ApexContainer>
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-2xl md:text-3xl font-bold text-apex-deep mb-6">Research Outputs</h2>
                        <p className="text-apex-charcoal/70 text-lg">Depending on the engagement, our research practice can inform conceptual outputs such as:</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {OUTPUTS.map((output) => (
                            <div key={output} className="px-5 py-3 rounded bg-white border border-apex-soft text-apex-deep text-sm font-medium shadow-sm hover:border-apex-blue/30 transition-colors">
                                {output}
                            </div>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 8. INSIGHTS CONNECTION */}
            <ApexSection variant="white" className="py-24 border-t border-apex-soft">
                <ApexContainer>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <SectionHeader
                            eyebrow="Published Research"
                            title="Research becomes useful when understanding is shared."
                            description="Selected analysis, perspectives, and civic intelligence notes."
                        />
                        <Link href="/insights" className="btn-outline shrink-0">
                            Explore All Insights
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recentInsights.map((article) => (
                            <Link href={`/insights/${article.slug}`} key={article.id} className="group flex flex-col h-full bg-white rounded-xl border border-apex-soft p-7 shadow-sm hover:shadow-md hover:border-apex-blue/30 transition-all duration-300">
                                <div className="flex items-center justify-between mb-5">
                                    <ApexBadge>{article.category}</ApexBadge>
                                    <div className="flex items-center gap-1.5 text-apex-charcoal/40 text-[11px] font-medium">
                                        <Calendar className="w-3 h-3" />
                                        {article.date}
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-apex-deep leading-snug mb-3 group-hover:text-apex-blue transition-colors duration-200 flex-1">
                                    {article.title}
                                </h3>
                                <div className="flex items-center justify-between pt-5 border-t border-apex-soft mt-auto">
                                    <span className="text-xs font-semibold text-apex-charcoal group-hover:text-apex-blue transition-colors">
                                        Read Document
                                    </span>
                                    <div className="w-8 h-8 rounded-full border border-apex-soft flex items-center justify-center group-hover:bg-apex-blue group-hover:border-apex-blue transition-all duration-300">
                                        <ArrowRight className="w-3.5 h-3.5 text-apex-charcoal/40 group-hover:text-white transition-colors" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 9. RESEARCH CTA */}
            <ApexSection variant="dark" className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d161d] to-transparent pointer-events-none" />
                <ApexContainer className="relative z-10">
                    <div className="text-center max-w-2xl mx-auto">
                        <div className="w-12 h-[2px] bg-apex-blue/50 mx-auto mb-8" />
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Start with the question.</h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-10">
                            For complex civic, political, or policy questions, begin by rigorously understanding the environment.
                        </p>
                        <Link href="/contact" className="btn-primary inline-flex">
                            Start a Conversation
                        </Link>
                    </div>
                </ApexContainer>
            </ApexSection>

            <Footer />
        </main>
    );
}
