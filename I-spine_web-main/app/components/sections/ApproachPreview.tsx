"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ApexContainer, ApexSection, SectionHeader } from '../ApexLayout';

const METHODOLOGY = [
    { num: "01", title: "Listen", desc: "Understanding the political environment and specific challenges at hand." },
    { num: "02", title: "Research", desc: "Rigorous, independent inquiry into public opinion and policy context." },
    { num: "03", title: "Interpret", desc: "Translating data and research findings into strategic insights." },
    { num: "04", title: "Strategise", desc: "Developing tailored, evidence-based recommendations." },
    { num: "05", title: "Communicate", desc: "Building narratives that connect with target audiences." },
    { num: "06", title: "Execute", desc: "Coordinating action and field engagement for measurable progress." }
];

export default function ApproachPreview() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

    return (
        <ApexSection variant="white" className="py-24 md:py-32 overflow-hidden" id="approach-preview">
            <ApexContainer>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <SectionHeader
                        eyebrow="Our Methodology"
                        title="A Structured Framework"
                        description="From deep civic understanding to principled strategic action."
                    />
                    <Link href="/our-approach" className="btn-outline shrink-0">
                        See Our Approach
                    </Link>
                </div>

                <div className="relative" ref={containerRef}>
                    {/* Desktop Progress Line */}
                    <div className="hidden lg:block absolute top-[40px] left-0 right-0 h-[1px] bg-apex-soft z-0">
                        <motion.div 
                            className="h-full bg-apex-blue origin-left"
                            style={{ width: progressWidth }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-12">
                        {METHODOLOGY.map((step, index) => (
                            <motion.div 
                                key={step.num}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative z-10 flex flex-col lg:items-start"
                            >
                                {/* Number Node */}
                                <div className="w-20 h-20 bg-apex-soft rounded-full flex items-center justify-center border-4 border-white mb-6 shrink-0 lg:mx-0">
                                    <span className="text-xl font-bold text-apex-deep">{step.num}</span>
                                </div>
                                
                                {/* Content */}
                                <div>
                                    <h4 className="text-lg font-bold text-apex-deep mb-2">{step.title}</h4>
                                    <p className="text-sm text-apex-charcoal/70 leading-relaxed pr-4">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </ApexContainer>
        </ApexSection>
    );
}
