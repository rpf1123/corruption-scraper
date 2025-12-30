import Header from '@/components/header';
import CaseCard from '@/components/case-card';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function PersonProfile({ params }: { params: { id: string } }) {
    // Mock Data
    const person = {
        id: params.id,
        name: 'Arvind Kejriwal',
        aliases: ['AK', 'Muffler Man'],
        photoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Arvind_Kejriwal_%28cropped%29.jpg/220px-Arvind_Kejriwal_%28cropped%29.jpg',
        position: 'Chief Minister of Delhi',
        party: 'Aam Aadmi Party',
        status: 'Active',
        bio: 'Arvind Kejriwal is an Indian politician, former bureaucrat and activist who is the current and 7th Chief Minister of Delhi since February 2015. He was also the Chief Minister of Delhi from December 2013 to February 2014, stepping down after 49 days of assuming power.',
        cases: [
            { id: '1', title: 'Delhi Liquor Policy Case', type: 'Scam', status: 'Under Investigation', amount: '₹100 Crore', date: '2023-11-15' }
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Profile Header */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-lg overflow-hidden shrink-0 border-4 border-slate-100 shadow-sm relative">
                            <img src={person.photoUrl} alt={person.name} className="w-full h-full object-cover" />
                        </div>

                        <div className="flex-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{person.name}</h1>
                                    <div className="text-xl text-slate-600 mb-4">{person.position} • {person.party}</div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {person.aliases.map(a => <Badge key={a} variant="secondary">{a}</Badge>)}
                                        <Badge variant={person.status === 'Active' ? 'default' : 'destructive'} className={person.status === 'Active' ? 'bg-green-600' : ''}>
                                            {person.status}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed max-w-3xl">{person.bio}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <Tabs defaultValue="cases" className="space-y-6">
                    <TabsList>
                        <TabsTrigger value="cases">Involved Cases</TabsTrigger>
                        <TabsTrigger value="timeline">Timeline</TabsTrigger>
                        <TabsTrigger value="network">Network</TabsTrigger>
                    </TabsList>

                    <TabsContent value="cases">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {person.cases.map(c => <CaseCard key={c.id} caseData={c} />)}
                        </div>
                    </TabsContent>

                    <TabsContent value="timeline">
                        <Card>
                            <CardHeader>
                                <CardTitle>Activity Timeline</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="relative border-l-2 border-slate-200 ml-3 space-y-8 py-4">
                                    <div className="ml-6 relative">
                                        <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></span>
                                        <div className="font-bold text-slate-900">Nov 2023</div>
                                        <div className="text-slate-600">Summoned by ED for questioning in liquor policy case.</div>
                                    </div>
                                    <div className="ml-6 relative">
                                        <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></span>
                                        <div className="font-bold text-slate-900">Feb 2015</div>
                                        <div className="text-slate-600">Sworn in as Chief Minister of Delhi for the second time.</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="network">
                        <Card>
                            <CardContent className="p-0 h-[400px] flex items-center justify-center bg-slate-100 text-slate-400">
                                Graph View Placeholder
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
