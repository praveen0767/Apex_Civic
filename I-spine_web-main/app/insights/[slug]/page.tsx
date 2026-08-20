"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Share2, Clock, Bookmark, ChevronUp } from 'lucide-react';
import { articles as articlesData } from '../../data/articles';
import { useParams, notFound } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function ArticlePage() {
    const params = useParams();
    const slug = params?.slug as string;
    const [showScrollTop, setShowScrollTop] = useState(false);
    
    const article = articlesData.find(a => a.slug === slug);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 1000);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleShare = async () => {
        const shareData = {
            title: article?.title,
            text: article?.subtitle,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("Article link copied to clipboard");
            }
        } catch (err) {
            console.error("Error sharing:", err);
        }
    };

    if (!article) {
        notFound();
    }

    const calculateReadingTime = (text: string) => {
        const wordsPerMinute = 200;
        const words = text.split(/\s+/).length;
        return Math.max(1, Math.ceil(words / wordsPerMinute));
    };

    const readingTime = calculateReadingTime(article.content);

    // Get related articles (same category, excluding current)
    const relatedArticles = articlesData
        .filter(a => a.category === article.category && a.id !== article.id && !a.content.includes('available soon'))
        .slice(0, 2);

    const renderContent = (content: string) => {
        if (content.includes('available soon')) {
            return (
                <div className="py-20 text-center border border-apex-soft bg-apex-soft/30">
                    <p className="text-apex-charcoal/60 font-medium">This analysis is currently being updated for publication.</p>
                </div>
            );
        }

        const paragraphs = content.split('\n');
        return paragraphs.map((line, i) => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('### ')) {
                return (
                    <motion.h2 
                        key={i} 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-2xl md:text-3xl font-bold text-apex-deep mt-16 mb-8"
                    >
                        {trimmedLine.replace('### ', '')}
                    </motion.h2>
                );
            }
            if (trimmedLine.startsWith('•') || trimmedLine.startsWith('- ')) {
                return (
                    <motion.li 
                        key={i} 
                        className="ml-6 text-lg md:text-xl text-apex-charcoal/80 mb-4 list-none relative pl-6 leading-relaxed"
                    >
                        <span className="absolute left-0 top-3 w-3 h-3 bg-apex-blue/20 rounded-full flex items-center justify-center">
                            <span className="w-1.5 h-1.5 bg-apex-blue rounded-full" />
                        </span>
                        {trimmedLine.replace(/^[•-]\s*/, '')}
                    </motion.li>
                );
            }
            if (/^\d+\./.test(trimmedLine)) {
                return (
                    <motion.div 
                        key={i} 
                        className="bg-apex-soft p-8 border-l-4 border-apex-blue my-10"
                    >
                        <p className="text-lg md:text-xl text-apex-deep font-semibold leading-relaxed">
                            {trimmedLine}
                        </p>
                    </motion.div>
                );
            }
            if (trimmedLine === '') {
                return <div key={i} className="h-6" />;
            }

            // Drop cap for the first actual paragraph
            if (i === 0 || (i === 1 && paragraphs[0].trim() === '') || (i === 2 && paragraphs[1].trim() === '')) {
                const firstLetter = trimmedLine.charAt(0);
                const restOfLine = trimmedLine.slice(1);
                // Don't drop-cap if it's not a letter (e.g. quote marks)
                if (/[a-zA-Z]/.test(firstLetter)) {
                    return (
                        <p key={i} className="text-lg md:text-xl text-apex-charcoal/80 leading-relaxed mb-8">
                            <span className="float-left text-6xl font-bold text-apex-blue mr-4 mt-1 leading-none">
                                {firstLetter}
                            </span>
                            {restOfLine}
                        </p>
                    );
                }
            }

            return (
                <p key={i} className="text-lg md:text-xl text-apex-charcoal/80 leading-relaxed mb-8">
                    {line}
                </p>
            );
        });
    };

    return (
        <main className="min-h-screen bg-white">
            <motion.div
                className="fixed top-0 left-0 right-0 h-[3px] bg-apex-blue z-[60] origin-left"
                style={{ scaleX }}
            />

            <Navigation />

            {/* Breadcrumb nav inside article */}
            <div className="pt-32 pb-4 border-b border-apex-soft bg-white">
                <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs">
                        <Link href="/" className="text-apex-charcoal/40 hover:text-apex-blue transition-colors">Home</Link>
                        <span className="text-apex-charcoal/20">/</span>
                        <Link href="/insights" className="text-apex-charcoal/40 hover:text-apex-blue transition-colors">Insights</Link>
                        <span className="text-apex-charcoal/20">/</span>
                        <span className="text-apex-deep font-medium truncate max-w-[200px] md:max-w-[400px]">{article.title}</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-1.5 text-apex-charcoal/40 text-xs font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            {readingTime} min read
                        </div>
                        <button 
                            onClick={handleShare}
                            className="text-apex-charcoal/40 hover:text-apex-blue transition-colors flex items-center gap-1.5 text-xs font-medium"
                            aria-label="Share article"
                        >
                            <Share2 className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Share</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Article Hero */}
            <header className="pt-20 pb-16 px-6 bg-[#FAFCFF] border-b border-apex-blue/5">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-4 mb-8">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-apex-blue">
                                {article.category}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-apex-charcoal/20" />
                            <span className="text-[10px] font-semibold text-apex-charcoal/40 tracking-widest uppercase">
                                {article.date}
                            </span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-apex-deep leading-[1.1] mb-10 tracking-tight">
                            {article.title}
                        </h1>
                        
                        <div className="max-w-3xl mx-auto">
                            <p className="text-xl md:text-2xl text-apex-charcoal/60 leading-relaxed font-medium">
                                {article.subtitle}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-20 py-24">
                
                {/* Article Body */}
                <article className="w-full mx-auto max-w-[720px] lg:mx-0">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="prose prose-lg max-w-none prose-p:text-apex-charcoal/80 prose-headings:text-apex-deep">
                            {renderContent(article.content)}
                        </div>
                    </motion.div>

                    {/* End of article marker */}
                    <div className="mt-16 flex items-center justify-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-apex-blue" />
                        <div className="w-2 h-2 rounded-full bg-apex-blue/40" />
                        <div className="w-2 h-2 rounded-full bg-apex-blue/10" />
                    </div>
                </article>

                {/* Sidebar */}
                <aside className="hidden lg:block space-y-12">
                    <div className="sticky top-32 space-y-8">
                        <div className="p-8 bg-apex-soft border border-apex-blue/5 rounded">
                            <ThemeLabel>Authority</ThemeLabel>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-apex-deep flex items-center justify-center text-white text-lg font-bold">
                                    A
                                </div>
                                <div>
                                    <p className="text-sm font-bold tracking-widest text-apex-deep">Apex Editorial</p>
                                    <p className="text-[10px] text-apex-charcoal/50 uppercase tracking-widest mt-1">Civic & Political Research</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 border border-apex-soft">
                            <ThemeLabel>Subject Focus</ThemeLabel>
                            <div className="flex flex-col gap-3">
                                {["Strategic Assessment", "Civic Environment", "Policy Implications", "Public Trust"].map(tag => (
                                    <div key={tag} className="flex items-center gap-3 text-apex-charcoal/70 text-sm group">
                                        <div className="w-1 h-1 bg-apex-blue group-hover:scale-150 transition-transform" />
                                        {tag}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 bg-apex-deep text-white">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4 flex items-center gap-2">
                                <Bookmark className="w-3.5 h-3.5" />
                                Context
                            </p>
                            <p className="text-sm text-white/80 leading-relaxed font-medium">
                                This analysis supports our ongoing evaluation of democratic institutions and civic engagement frameworks.
                            </p>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Related Articles Bridge */}
            <div className="bg-apex-soft py-24 border-t border-apex-blue/10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-bold text-apex-deep mb-2">Continue Reading</h3>
                            <p className="text-apex-charcoal/60">More analysis in {article.category}</p>
                        </div>
                        <Link href="/insights" className="hidden md:inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-apex-blue hover:text-apex-deep transition-colors">
                            All Insights <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {relatedArticles.length > 0 ? (
                            relatedArticles.map((rel) => (
                                <Link key={rel.id} href={`/insights/${rel.slug}`} className="group bg-white p-8 border border-apex-blue/5 hover:border-apex-blue/30 transition-colors">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-apex-charcoal/40 block mb-4">
                                        {rel.date}
                                    </span>
                                    <h4 className="text-xl font-bold text-apex-deep mb-4 group-hover:text-apex-blue transition-colors line-clamp-2">
                                        {rel.title}
                                    </h4>
                                    <p className="text-sm text-apex-charcoal/60 line-clamp-2">
                                        {rel.subtitle}
                                    </p>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-apex-charcoal/40">
                                No additional articles in this category.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />

            {/* Scroll to Top */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="fixed bottom-10 right-10 w-12 h-12 bg-apex-deep text-white flex items-center justify-center transition-colors z-50 hover:bg-apex-blue"
                    >
                        <ChevronUp className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>
        </main>
    );
}

const ThemeLabel = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] text-apex-blue mb-6 ${className}`}>
        {children}
    </p>
);
