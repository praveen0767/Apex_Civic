"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ApexContainer, ApexSection } from '../ApexLayout';

export default function EngagementCTA() {
    return (
        <ApexSection variant="dark" className="py-24 md:py-32 relative overflow-hidden border-t border-white/5">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-apex-blue/5 to-transparent pointer-events-none" />
            
            <ApexContainer className="relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <div className="w-12 h-[2px] bg-apex-blue/50 mx-auto mb-8" />
                    
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Have a complex civic or political challenge?
                    </h2>
                    
                    <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
                        We partner with leaders and institutions to navigate intricate political environments. Reach out to discuss your strategic objectives with our advisory team.
                    </p>
                    
                    <Link href="/contact" className="btn-primary inline-flex">
                        Work With Us
                    </Link>
                </motion.div>
            </ApexContainer>
        </ApexSection>
    );
}
