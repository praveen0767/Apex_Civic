import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    // Update baseUrl with real domain when confirmed
    const baseUrl = 'https://apexcivicconsulting.com';

    const publicRoutes = [
        { url: `${baseUrl}/`, changeFrequency: 'monthly' as const, priority: 1.0 },
        { url: `${baseUrl}/about`, changeFrequency: 'monthly' as const, priority: 0.8 },
        { url: `${baseUrl}/what-we-do`, changeFrequency: 'monthly' as const, priority: 0.9 },
        { url: `${baseUrl}/research`, changeFrequency: 'weekly' as const, priority: 0.8 },
        { url: `${baseUrl}/insights`, changeFrequency: 'weekly' as const, priority: 0.8 },
        { url: `${baseUrl}/our-approach`, changeFrequency: 'monthly' as const, priority: 0.7 },
        { url: `${baseUrl}/contact`, changeFrequency: 'monthly' as const, priority: 0.9 },
    ];

    return publicRoutes.map((route) => ({
        url: route.url,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
    // Note: /insights/[slug] entries should be added dynamically once article content is reviewed
}
