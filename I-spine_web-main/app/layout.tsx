import './globals.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

// Base metadata — individual pages override title and description
export const metadata: Metadata = {
    metadataBase: new URL('https://apexcivicconsulting.com'), // Update with real domain when available
    title: {
        default: 'APEX CIVIC CONSULTING PVT. LTD. | Political Strategy, Research & Public Policy',
        template: '%s | Apex Civic Consulting',
    },
    description: 'Apex Civic Consulting is a professional political strategy, public policy, civic research, and communications consultancy.',
    keywords: ['political strategy', 'public policy', 'civic consulting', 'political research', 'civic engagement', 'India'],
    authors: [{ name: 'Apex Civic Consulting' }],
    creator: 'Apex Civic Consulting Pvt. Ltd.',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://apexcivicconsulting.com',
        siteName: 'Apex Civic Consulting',
        title: 'APEX CIVIC CONSULTING PVT. LTD. | Political Strategy, Research & Public Policy',
        description: 'Apex Civic Consulting is a professional political strategy, public policy, civic research, and communications consultancy.',
        images: [
            {
                url: '/brand/logo/primary/apex-logo.png', // Replace with proper OG image in Phase 5
                width: 400,
                height: 400,
                alt: 'Apex Civic Consulting',
            },
        ],
    },
    twitter: {
        card: 'summary',
        title: 'Apex Civic Consulting | Political Strategy & Public Policy',
        description: 'Professional political strategy, public policy, and civic research consulting.',
        // site: '@apexcivicconsulting', // Uncomment when verified account exists
    },
    icons: {
        icon: '/brand/favicon/favicon.ico', // Supply favicon from client
    },
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Apex Civic Consulting Pvt. Ltd.',
        url: 'https://apexcivicconsulting.com', // Update with real domain
        logo: '/brand/logo/primary/apex-logo.png',
        description: 'Political strategy, public policy, civic research, and communications consulting.',
        serviceType: [
            'Political Consulting',
            'Public Policy Advisory',
            'Civic Research',
            'Political Communications',
            'Community Engagement',
        ],
    };

    return (
        <html lang="en" className={`${inter.variable}`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className="bg-white text-apex-charcoal antialiased selection:bg-apex-blue selection:text-white">
                {children}
            </body>
        </html>
    );
}
