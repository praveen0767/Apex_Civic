"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { ApexContainer, ApexSection, SectionHeader, ApexBadge } from '../ApexLayout';
import { articles } from '../../data/articles';

export default function InsightsPreview() {
    // Only grab the first 3 insights for the homepage preview
    const recentInsights = articles.slice(0, 3);

    return (
        <ApexSection variant="soft" className="py-24">
            <ApexContainer>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <SectionHeader
                        eyebrow="Insights"
                        title="Latest Analysis & Perspectives"
                        description="Political analysis, policy perspectives, and civic trends."
                    />
                    <Link href="/insights" className="btn-outline shrink-0">
                        View All Insights
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recentInsights.map((article, index) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/insights/${article.slug}`} className="group flex flex-col h-full bg-white rounded-xl border border-apex-soft p-7 shadow-sm hover:shadow-md hover:border-apex-blue/30 transition-all duration-300">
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

                                <p className="text-sm text-apex-charcoal/60 leading-relaxed mb-6 line-clamp-3">
                                    {article.subtitle}
                                </p>

                                <div className="flex items-center justify-between pt-5 border-t border-apex-soft mt-auto">
                                    <span className="text-xs font-semibold text-apex-charcoal group-hover:text-apex-blue transition-colors">
                                        Read Analysis
                                    </span>
                                    <div className="w-8 h-8 rounded-full border border-apex-soft flex items-center justify-center group-hover:bg-apex-blue group-hover:border-apex-blue transition-all duration-300">
                                        <ArrowRight className="w-3.5 h-3.5 text-apex-charcoal/40 group-hover:text-white transition-colors" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </ApexContainer>
        </ApexSection>
    );
}
