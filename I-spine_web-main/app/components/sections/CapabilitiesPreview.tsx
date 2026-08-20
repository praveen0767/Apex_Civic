"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ApexContainer, ApexSection, SectionHeader } from '../ApexLayout';

const CAPABILITIES = [
    {
        title: "Political Strategy",
        desc: "Strategic counsel for leaders navigating complex electoral environments.",
    },
    {
        title: "Public Policy & Governance",
        desc: "Research-led policy analysis and governance advisory.",
    },
    {
        title: "Civic Research & Public Opinion",
        desc: "Structured intelligence to map public sentiment and community needs.",
    },
    {
        title: "Political Communications",
        desc: "Narrative strategy and message development for public leaders.",
    },
    {
        title: "Digital & Community Engagement",
        desc: "Connecting leaders with citizens through digital strategy.",
    },
    {
        title: "Grassroots Strategy",
        desc: "Ground-level organizing and constituency mobilization.",
    }
];

export default function CapabilitiesPreview() {
    return (
        <ApexSection variant="soft" className="py-24">
            <ApexContainer>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <SectionHeader
                        eyebrow="Capabilities"
                        title="Six Core Practice Areas"
                        description="Comprehensive consulting across the civic and political spectrum."
                    />
                    <Link href="/what-we-do" className="btn-outline shrink-0">
                        Explore What We Do
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CAPABILITIES.map((cap, i) => (
                        <motion.div
                            key={cap.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="group relative bg-white border border-apex-soft p-8 rounded-xl hover:shadow-lg hover:border-apex-blue/30 transition-all duration-300 flex flex-col justify-between h-56 overflow-hidden"
                        >
                            {/* Decorative accent */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-apex-blue transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            
                            <h3 className="text-xl font-bold text-apex-deep group-hover:text-apex-blue transition-colors relative z-10 pr-6">
                                {cap.title}
                            </h3>
                            
                            <div className="mt-4 flex-1">
                                <p className="text-sm text-apex-charcoal/70 leading-relaxed md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {cap.desc}
                                </p>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-apex-deep/40 group-hover:text-apex-blue transition-colors">
                                <span>Learn More</span>
                                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </ApexContainer>
        </ApexSection>
    );
}
