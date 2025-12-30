import Header from '@/components/header';
import dynamic from 'next/dynamic';

const RelationshipGraph = dynamic(() => import('@/components/relationship-graph'), { ssr: false });

export default function GraphPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-6">Corruption Network Graph</h1>
                <p className="text-slate-600 mb-8 max-w-3xl">
                    Visualizing the complex web of relationships between persons, organizations, and cases.
                    Use this interactive graph to explore connections.
                </p>

                <div className="bg-white p-4 rounded-xl shadow-sm border">
                    <RelationshipGraph />
                </div>
            </div>
        </div>
    );
}
