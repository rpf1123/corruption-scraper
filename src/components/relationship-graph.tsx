'use client';

import { useEffect, useRef } from 'react';
import { Network } from 'vis-network';

export default function RelationshipGraph() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Mock Data
        const nodes = [
            { id: 1, label: 'Arvind Kejriwal', group: 'person', shape: 'circularImage', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Arvind_Kejriwal_%28cropped%29.jpg/220px-Arvind_Kejriwal_%28cropped%29.jpg' },
            { id: 2, label: 'Manish Sisodia', group: 'person', shape: 'circularImage', image: '' },
            { id: 3, label: 'Sanjay Singh', group: 'person' },
            { id: 4, label: 'Delhi Liquor Scam', group: 'case', value: 20, color: '#dc2626' },
            { id: 5, label: 'CBI', group: 'org', shape: 'box' },
            { id: 6, label: 'ED', group: 'org', shape: 'box' },
        ];

        const edges = [
            { from: 1, to: 4, label: 'Accused' },
            { from: 2, to: 4, label: 'Accused' },
            { from: 3, to: 4, label: 'Accused' },
            { from: 5, to: 4, label: 'Investigating' },
            { from: 6, to: 4, label: 'Investigating' },
            { from: 1, to: 2, label: 'Colleague' },
        ];

        const data = { nodes, edges };
        const options = {
            nodes: {
                borderWidth: 2,
                size: 30,
                font: { color: '#000000' }
            },
            groups: {
                person: { color: { background: '#bfdbfe', border: '#3b82f6' } }, // blue
                case: { color: { background: '#fca5a5', border: '#ef4444' } }, // red
                org: { color: { background: '#e2e8f0', border: '#64748b' } }, // slate
            },
            edges: {
                color: '#94a3b8',
                arrows: 'to',
                smooth: true
            },
            physics: {
                stabilization: false,
                barnesHut: {
                    gravitationalConstant: -2000,
                    springConstant: 0.04,
                    springLength: 95
                }
            },
            interaction: {
                hover: true,
                tooltipDelay: 200
            }
        };

        const network = new Network(containerRef.current, data, options);

        return () => {
            network.destroy();
        };
    }, []);

    return (
        <div ref={containerRef} className="w-full h-[600px] border rounded-lg bg-slate-50 relative" />
    );
}
