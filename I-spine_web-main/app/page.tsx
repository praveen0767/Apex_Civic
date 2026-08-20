import type { Metadata } from 'next';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

// Phase 5 Sections
import Hero from './components/sections/Hero';
import Positioning from './components/sections/Positioning';
import CapabilitiesPreview from './components/sections/CapabilitiesPreview';
import ResearchPreview from './components/sections/ResearchPreview';
import ApproachPreview from './components/sections/ApproachPreview';
import InsightsPreview from './components/sections/InsightsPreview';
import EngagementCTA from './components/sections/EngagementCTA';

export const metadata: Metadata = {
    title: 'APEX CIVIC CONSULTING PVT. LTD. | Political Strategy, Research & Public Policy',
    description: 'Apex Civic Consulting is a professional political strategy, public policy, civic research, and communications consultancy.',
};

export default function Home() {
    return (
        <main className="min-h-screen bg-white selection:bg-apex-blue selection:text-white">
            <LoadingScreen />
            <Navigation />

            <div id="home">
                <Hero />
            </div>

            <div id="positioning">
                <Positioning />
            </div>

            <div id="capabilities">
                <CapabilitiesPreview />
            </div>

            <div id="research">
                <ResearchPreview />
            </div>

            <div id="approach">
                <ApproachPreview />
            </div>

            <div id="insights">
                <InsightsPreview />
            </div>

            <div id="contact">
                <EngagementCTA />
            </div>

            <Footer />
        </main>
    );
}
