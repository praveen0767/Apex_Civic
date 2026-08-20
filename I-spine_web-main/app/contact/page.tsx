import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ApexContainer, ApexSection } from '../components/ApexLayout';
import ContactForm from '../components/ContactForm';
import { ArrowDown } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Apex Civic Consulting | Contact',
    description: 'Begin a serious conversation with Apex Civic Consulting. We evaluate political, civic, and strategic challenges through structured research and advisory.',
    openGraph: {
        title: 'Apex Civic Consulting | Contact',
        description: 'Begin a serious conversation with Apex Civic Consulting. We evaluate political, civic, and strategic challenges through structured research and advisory.',
        type: 'website',
    },
};

const engagementPathways = [
    {
        title: 'Strategy',
        description: 'Strategic questions, planning and advisory requirements.',
    },
    {
        title: 'Research',
        description: 'Political, civic, policy or contextual research.',
    },
    {
        title: 'Communication',
        description: 'Strategic communication and narrative requirements.',
    },
    {
        title: 'Engagement',
        description: 'Community, stakeholder or public engagement requirements.',
    },
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            {/* CONTACT HERO */}
            <ApexSection variant="soft" className="pt-40 pb-20 border-b border-apex-blue/5">
                <ApexContainer>
                    <div className="max-w-4xl">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-10 h-[2px] bg-apex-blue" />
                            <span className="text-xs font-bold uppercase tracking-widest text-apex-deep">
                                APEX CIVIC CONSULTING / CONTACT
                            </span>
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-apex-deep tracking-tight mb-8 leading-[1.1]">
                            Start with the challenge.
                        </h1>
                        
                        <p className="text-lg md:text-xl text-apex-charcoal/70 leading-relaxed max-w-2xl">
                            Tell us what you are working through. We will begin by understanding the context, objectives, and questions behind it. You do not need to know exactly what service you need before reaching out.
                        </p>
                    </div>
                </ApexContainer>
            </ApexSection>

            {/* TWO-COLUMN LAYOUT */}
            <ApexSection variant="white" className="py-24">
                <ApexContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                        
                        {/* LEFT COLUMN: Context & Process */}
                        <div className="lg:col-span-5 space-y-16">
                            
                            {/* Process Sequence */}
                            <div>
                                <h2 className="text-[10px] font-bold uppercase tracking-widest text-apex-blue mb-8">
                                    The Engagement Process
                                </h2>
                                
                                <div className="space-y-8 relative">
                                    <div className="absolute left-4 top-4 bottom-4 w-px bg-apex-soft" />
                                    
                                    <div className="relative pl-12">
                                        <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-apex-soft flex items-center justify-center text-[10px] font-bold text-apex-deep">
                                            01
                                        </div>
                                        <h3 className="text-lg font-bold text-apex-deep mb-2">Share the Context</h3>
                                        <p className="text-sm text-apex-charcoal/70 leading-relaxed">
                                            Tell us what you are working through. Describe the civic, political, or strategic challenge.
                                        </p>
                                    </div>
                                    
                                    <div className="relative pl-12">
                                        <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-apex-soft flex items-center justify-center text-[10px] font-bold text-apex-deep">
                                            02
                                        </div>
                                        <h3 className="text-lg font-bold text-apex-deep mb-2">Understand the Question</h3>
                                        <p className="text-sm text-apex-charcoal/70 leading-relaxed">
                                            We review your objectives and requirements to ensure we can provide meaningful value.
                                        </p>
                                    </div>

                                    <div className="relative pl-12">
                                        <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-apex-deep flex items-center justify-center text-[10px] font-bold text-white shadow-sm shadow-apex-deep/20">
                                            03
                                        </div>
                                        <h3 className="text-lg font-bold text-apex-deep mb-2">Begin the Conversation</h3>
                                        <p className="text-sm text-apex-charcoal/70 leading-relaxed">
                                            If there is alignment, our next discussion will explore the appropriate direction of work.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <hr className="border-apex-soft" />

                            {/* Engagement Pathways */}
                            <div>
                                <h2 className="text-[10px] font-bold uppercase tracking-widest text-apex-blue mb-8">
                                    Engagement Areas
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                                    {engagementPathways.map((path) => (
                                        <div key={path.title}>
                                            <h3 className="text-sm font-bold text-apex-deep mb-2">{path.title}</h3>
                                            <p className="text-xs text-apex-charcoal/60 leading-relaxed">{path.description}</p>
                                        </div>
                                    ))}
                                    <div>
                                        <h3 className="text-sm font-bold text-apex-deep mb-2">Other Enquiries</h3>
                                        <p className="text-xs text-apex-charcoal/60 leading-relaxed">For requirements that do not fit neatly into one category.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Direct Contact Option (Generic Fallback) */}
                            <div className="p-8 bg-apex-soft border border-apex-blue/5">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-apex-deep mb-4">
                                    Direct Contact
                                </h3>
                                <p className="text-sm text-apex-charcoal/70 leading-relaxed mb-4">
                                    If you prefer not to use the form, you can send an initial enquiry via email.
                                </p>
                                <a href="mailto:Apexofficial@gmail.com" className="text-apex-blue font-semibold hover:text-apex-deep transition-colors text-sm">
                                    Apexofficial@gmail.com
                                </a>
                            </div>

                        </div>

                        {/* RIGHT COLUMN: Contact Form */}
                        <div className="lg:col-span-7">
                            <ContactForm />
                        </div>
                        
                    </div>
                </ApexContainer>
            </ApexSection>

            <Footer />
        </main>
    );
}
