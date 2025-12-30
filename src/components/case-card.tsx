
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, IndianRupee } from 'lucide-react';

// Minimal interface if types aren't fully set up yet
interface CaseProps {
    id: string;
    title: string;
    amount: string;
    status: string;
    date: string;
    type: string;
}

export default function CaseCard({ caseData }: { caseData: CaseProps }) {
    return (
        <Link href={`/cases/${caseData.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full border-l-4 border-l-blue-800">
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-4">
                        <Badge variant="outline" className="mb-2 bg-blue-50 text-blue-900 border-blue-200">
                            {caseData.type}
                        </Badge>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${caseData.status === 'Convicted' ? 'bg-green-100 text-green-800' :
                            caseData.status === 'Under Investigation' ? 'bg-orange-100 text-orange-800' :
                                'bg-slate-100 text-slate-800'
                            }`}>
                            {caseData.status}
                        </span>
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">{caseData.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-4">
                    <div className="flex items-center gap-2 text-slate-600 font-medium mb-1">
                        <IndianRupee className="w-4 h-4" />
                        <span>{caseData.amount}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>Reported: {caseData.date}</span>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
