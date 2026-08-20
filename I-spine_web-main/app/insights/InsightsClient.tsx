"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { articles } from '../data/articles';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection, ApexDivider, ApexBadge } from '../components/ApexLayout';

export default function InsightsClient() {
    const [activeCategory, setActiveCategory] = useState<string>('All');

    // Extract unique categories from actual article data
    const categories = useMemo(() => {
        const cats = new Set(articles.map(a => a.category));
        return ['All', ...Array.from(cats)];
    }, []);

    // Filter articles based on active category
    const filteredArticles = useMemo(() => {
        return activeCategory === 'All' 
            ? articles 
            : articles.filter(a => a.category === activeCategory);
    }, [activeCategory]);

    // Determine featured article (first one marked featured, or fallback to first article)
    const featuredArticle = useMemo(() => {
        return articles.find(a => a.featured && a.content && !a.content.includes('available soon')) || articles[0];
    }, []);

    // Remaining articles (excluding featured if we are on 'All')
    const remainingArticles = useMemo(() => {
        if (activeCategory === 'All') {
            return filteredArticles.filter(a => a.id !== featuredArticle.id);
        }
        return filteredArticles;
    }, [filteredArticles, activeCategory, featuredArticle]);

    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* 1. EDITORIAL HERO */}
            <ApexSection variant="soft" className="pt-40 pb-20 border-b border-apex-blue/10">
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
                                APEX CIVIC CONSULTING / INSIGHTS
                            </span>
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]"
                        >
                            Context for a changing<br className="hidden md:block" /> civic landscape.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed max-w-2xl"
                        >
                            Apex explores political, civic, policy, and communication questions through structured analysis and evidence-led reasoning.
                        </motion.p>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* 2. FEATURED INSIGHT (Only show on 'All' category) */}
            {activeCategory === 'All' && featuredArticle && (
                <ApexSection variant="white" className="py-24 border-b border-apex-soft">
                    <ApexContainer>
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                        >
                            {/* Abstract Graphic for Featured Article */}
                            <div className="lg:col-span-6 bg-apex-soft rounded-xl aspect-[4/3] border border-apex-blue/10 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700">
                                    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                        <defs>
                                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#245B85" strokeWidth="0.5" />
                                            </pattern>
                                        </defs>
                                        <rect width="100" height="100" fill="url(#grid)" />
                                    </svg>
                                </div>
                                <div className="relative z-10 w-24 h-24 border border-apex-blue/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700 ease-out">
                                    <div className="w-16 h-16 border border-apex-blue/60 rounded-full flex items-center justify-center">
                                        <div className="w-8 h-8 bg-apex-blue rounded-full" />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="lg:col-span-6 flex flex-col items-start">
                                <div className="flex items-center gap-4 mb-6">
                                    <ApexBadge>{featuredArticle.category}</ApexBadge>
                                    <span className="text-xs font-medium text-apex-charcoal/40 uppercase tracking-widest">{featuredArticle.date}</span>
                                </div>
                                <Link href={`/insights/${featuredArticle.slug}`} className="group">
                                    <h2 className="text-3xl md:text-4xl font-bold text-apex-deep leading-tight mb-6 group-hover:text-apex-blue transition-colors duration-300">
                                        {featuredArticle.title}
                                    </h2>
                                </Link>
                                <p className="text-apex-charcoal/70 text-lg leading-relaxed mb-8">
                                    {featuredArticle.subtitle}
                                </p>
                                <Link href={`/insights/${featuredArticle.slug}`} className="btn-outline inline-flex items-center gap-3 group">
                                    Read Insight
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    </ApexContainer>
                </ApexSection>
            )}

            {/* 3. CATEGORY NAVIGATION & ARTICLE GRID */}
            <ApexSection variant="soft" className="py-24">
                <ApexContainer>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div>
                            <h2 className="text-2xl font-bold text-apex-deep mb-2">Editorial Archive</h2>
                            <p className="text-apex-charcoal/60 text-sm">Explore our ongoing analysis by topic.</p>
                        </div>
                        
                        {/* Filters */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`text-xs font-semibold px-4 py-2 border transition-all duration-200 ${
                                        activeCategory === cat
                                            ? 'bg-apex-deep text-white border-apex-deep'
                                            : 'bg-white text-apex-charcoal border-apex-soft hover:border-apex-blue/40 hover:text-apex-blue'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Article Grid */}
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {remainingArticles.map((article) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4 }}
                                    key={article.id}
                                    className="flex"
                                >
                                    <Link href={`/insights/${article.slug}`} className="group flex flex-col w-full bg-white border border-apex-soft p-8 hover:border-apex-blue/30 transition-all duration-300">
                                        <div className="flex flex-col flex-1">
                                            <div className="flex items-center justify-between mb-6">
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-apex-blue">
                                                    {article.category}
                                                </span>
                                                <span className="text-[10px] font-semibold text-apex-charcoal/40 tracking-widest">
                                                    {article.date}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-bold text-apex-deep leading-snug mb-4 group-hover:text-apex-blue transition-colors duration-200">
                                                {article.title}
                                            </h3>
                                            <p className="text-sm text-apex-charcoal/60 leading-relaxed mb-8 line-clamp-3">
                                                {article.subtitle}
                                            </p>
                                        </div>
                                        <div className="pt-6 border-t border-apex-soft mt-auto flex items-center justify-between">
                                            <span className="text-xs font-bold uppercase tracking-widest text-apex-deep group-hover:text-apex-blue transition-colors">
                                                Read Analysis
                                            </span>
                                            <ChevronRight className="w-4 h-4 text-apex-blue opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {remainingArticles.length === 0 && (
                        <div className="py-20 text-center text-apex-charcoal/50">
                            No articles found for this category.
                        </div>
                    )}
                </ApexContainer>
            </ApexSection>

            {/* 4. RESEARCH CONNECTION */}
            <ApexSection variant="dark" className="py-32">
                <ApexContainer>
                    <div className="max-w-3xl mx-auto text-center">
                        <ApexDivider className="mx-auto" />
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight">
                            Research helps us understand.<br />Insights help us explain.
                        </h2>
                        <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
                            The articles above are informed by our ongoing research into political environments, institutional dynamics, and civic behavior.
                        </p>
                        <Link href="/research" className="btn-primary bg-white text-apex-deep hover:bg-white/90 border-transparent">
                            Explore Our Research
                        </Link>
                    </div>
                </ApexContainer>
            </ApexSection>

            <Footer />
        </main>
    );
}
