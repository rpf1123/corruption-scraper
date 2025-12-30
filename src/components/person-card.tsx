
import Link from 'next/link';
import { Card, CardContent } from './ui/card';

interface PersonProps {
    id: string;
    name: string;
    photoUrl?: string; // photoUrl can be optional
    position: string;
    casesCount: number;
    status: string;
}

export default function PersonCard({ person }: { person: PersonProps }) {
    return (
        <Link href={`/persons/${person.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden group">
                <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                    {person.photoUrl ? (
                        <img
                            src={person.photoUrl}
                            alt={person.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-slate-300">
                            {person.name.charAt(0)}
                        </div>
                    )}
                </div>
                <CardContent className="p-4">
                    <h3 className="font-bold text-lg text-slate-900 mb-1">{person.name}</h3>
                    <p className="text-sm text-slate-500 mb-2">{person.position}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{person.casesCount} Cases</span>
                        <span>{person.status}</span>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
