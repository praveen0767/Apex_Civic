"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ApexContainer, ApexSection } from '../ApexLayout';

export default function Positioning() {
    return (
        <ApexSection variant="white" className="py-24 md:py-32 border-b border-apex-soft">
            <ApexContainer>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
                    
                    {/* Left: Statement */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7"
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl text-apex-deep font-bold leading-[1.2] tracking-tight">
                            &ldquo;Politics is shaped by people, institutions, narratives, and evidence.&rdquo;
                        </h2>
                    </motion.div>

                    {/* Right: Explanation */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-5"
                    >
                        <p className="text-apex-charcoal/70 text-lg md:text-xl leading-relaxed mb-8">
                            Apex works across research, strategy, policy, communication, and engagement to help leaders and organisations understand their context and act with clarity.
                        </p>
                        <p className="text-sm font-semibold text-apex-charcoal uppercase tracking-widest border-l-2 border-apex-blue pl-4 py-1">
                            An Independent Civic Advisory
                        </p>
                    </motion.div>

                </div>
            </ApexContainer>
        </ApexSection>
    );
}
