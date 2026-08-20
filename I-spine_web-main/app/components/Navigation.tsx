"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/what-we-do", label: "What We Do" },
    { href: "/research", label: "Research" },
    { href: "/insights", label: "Insights" },
    { href: "/our-approach", label: "Our Approach" },
    { href: "/contact", label: "Contact" },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { scrollY } = useScroll();

    const headerShadow = useTransform(scrollY, [0, 50], ["none", "0 4px 6px -1px rgba(0,0,0,0.05)"]);
    const borderBottom = useTransform(scrollY, [0, 50], ["1px solid transparent", "1px solid #F3F8FC"]);

    useEffect(() => {
        if (isOpen) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "";
    }, [isOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <motion.header
            className="fixed inset-x-0 top-0 z-[60] bg-white"
            style={{ boxShadow: headerShadow, borderBottom }}
        >
            <nav className="max-w-[1440px] mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12 py-3 md:py-4">

                {/* Logo — Left */}
                <Link href="/" className="flex items-center shrink-0" aria-label="Apex Civic Consulting — Home">
                    <img
                        src="/brand/logo/primary/apex-logo.png"
                        alt="Apex Civic Consulting"
                        className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                </Link>

                {/* Desktop Nav — Center/Right */}
                <div className="hidden lg:flex items-center gap-8 xl:gap-10">
                    <ul className="flex items-center gap-5 xl:gap-7">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm font-semibold transition-colors duration-200 relative group ${
                                            isActive
                                                ? "text-apex-blue"
                                                : "text-apex-charcoal hover:text-apex-blue"
                                        }`}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-apex-blue rounded-full" />
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Primary CTA */}
                    <Link href="/contact" className="btn-primary text-sm">
                        Work With Us
                    </Link>
                </div>

                {/* Mobile Trigger */}
                <button
                    className="lg:hidden text-apex-charcoal p-2 hover:bg-apex-soft rounded-md transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed inset-0 top-[62px] bg-white z-50 flex flex-col px-5 sm:px-8 py-8 overflow-y-auto lg:hidden"
                >
                    <ul className="flex flex-col space-y-1">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`flex items-center text-lg font-semibold py-4 border-b border-apex-soft transition-colors duration-200 ${
                                            isActive ? "text-apex-blue" : "text-apex-charcoal"
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <Link
                        href="/contact"
                        className="btn-primary text-center mt-8"
                    >
                        Work With Us
                    </Link>
                </motion.div>
            )}
        </motion.header>
    );
}
