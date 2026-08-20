import React from 'react';
import Link from 'next/link';
import { Youtube, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import FooterContact from './FooterContact';

const footerNav = [
    { href: '/about', label: 'About' },
    { href: '/what-we-do', label: 'What We Do' },
    { href: '/research', label: 'Research' },
    { href: '/insights', label: 'Insights' },
    { href: '/our-approach', label: 'Our Approach' },
    { href: '/contact', label: 'Contact' },
];

const socialLinks = [
    { label: 'Facebook', icon: Facebook, url: '#' },
    { label: 'Instagram', icon: Instagram, url: '#' },
    { label: 'YouTube', icon: Youtube, url: '#' },
    { label: 'LinkedIn', icon: Linkedin, url: '#' },
    { label: 'X', icon: Twitter, url: '#' },
];

export default function Footer() {
    return (
        <footer className="relative bg-apex-charcoal text-white pt-20 pb-10 overflow-hidden border-t border-white/5">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-start mb-16">

                    {/* 1) Branding */}
                    <div className="lg:col-span-4 space-y-7 border-b lg:border-b-0 lg:border-r border-white/10 pb-12 lg:pb-0 pr-0 lg:pr-10">
                        <Link href="/" aria-label="Apex Civic Consulting — Home" className="inline-block hover:scale-105 transition-transform duration-300">
                            <div className="p-1 rounded-full bg-white shadow-md inline-block">
                                <img
                                    src="/brand/logo/primary/apex-logo.png"
                                    alt="Apex Civic Consulting"
                                    className="h-20 w-20 rounded-full object-cover"
                                />
                            </div>
                        </Link>
                        <div>
                            <h2 className="text-white text-xl font-bold tracking-tight mb-3 leading-snug">
                                APEX CIVIC CONSULTING<br />
                                <span className="text-white/50 font-normal text-sm">PVT. LTD.</span>
                            </h2>
                            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                                Political strategy, public policy, civic research, and communications consulting.
                            </p>
                        </div>

                        {/* Social icons */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            {socialLinks.map((s) => {
                                const Icon = s.icon;
                                return (
                                    <a
                                        key={s.label}
                                        href={s.url}
                                        aria-label={s.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-apex-blue transition-all duration-300"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* 2) Navigation */}
                    <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 pb-12 lg:pb-0 pl-0 lg:pl-10 pr-0 lg:pr-10">
                        <h4 className="text-white/40 text-[11px] uppercase tracking-widest font-semibold mb-7">Navigation</h4>
                        <ul className="space-y-4">
                            {footerNav.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm font-medium text-white/70 hover:text-apex-blue transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3) Contact Form */}
                    <div className="lg:col-span-5 pl-0 lg:pl-10">
                        <h4 className="text-white/40 text-[11px] uppercase tracking-widest font-semibold mb-7">Get in Touch</h4>
                        <FooterContact />
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <span className="text-xs text-white/30 font-medium">
                        © {new Date().getFullYear()} Apex Civic Consulting Pvt. Ltd. All rights reserved.
                    </span>
                    <div className="flex flex-wrap gap-6">
                        <Link href="#" className="text-xs text-white/30 hover:text-white/70 transition-colors font-medium">Privacy Policy</Link>
                        <Link href="#" className="text-xs text-white/30 hover:text-white/70 transition-colors font-medium">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
