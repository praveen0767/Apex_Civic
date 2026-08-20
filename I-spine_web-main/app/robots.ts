import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: [
                    '/',
                    '/about',
                    '/what-we-do',
                    '/research',
                    '/insights',
                    '/insights/',
                    '/our-approach',
                    '/contact',
                ],
                // Internal routes must NOT be crawled
                disallow: [
                    '/admin',
                    '/login',
                    '/intelligence',
                    '/api/',
                ],
            },
        ],
        sitemap: 'https://apexcivicconsulting.com/sitemap.xml',
        // Update with real domain when confirmed
    };
}
