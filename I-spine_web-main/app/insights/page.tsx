import type { Metadata } from 'next';
import InsightsClient from './InsightsClient';

export const metadata: Metadata = {
    title: 'Insights | APEX CIVIC CONSULTING PVT. LTD.',
    description: 'Political analysis, policy perspectives, civic trends, and research notes from Apex Civic Consulting.',
    openGraph: {
        title: 'Insights | APEX CIVIC CONSULTING PVT. LTD.',
        description: 'Political analysis, policy perspectives, civic trends, and research notes from Apex Civic Consulting.',
        type: 'website',
    },
};

export default function InsightsPage() {
    return <InsightsClient />;
}
