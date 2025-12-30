import Header from '@/components/header';
import PersonCard from '@/components/person-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function PersonsPage() {
    // Mock Data
    const persons = [
        { id: '1', name: 'Arvind Kejriwal', position: 'Chief Minister', casesCount: 1, status: 'Active', photoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Arvind_Kejriwal_%28cropped%29.jpg/220px-Arvind_Kejriwal_%28cropped%29.jpg' },
        { id: '2', name: 'Hemant Soren', position: 'Former CM', casesCount: 2, status: 'Arrested', photoUrl: '' },
        { id: '3', name: 'Lalu Prasad Yadav', position: 'Former CM', casesCount: 5, status: 'Convicted', photoUrl: '' },
        { id: '4', name: 'Manish Sisodia', position: 'Former Dy CM', casesCount: 1, status: 'In Custody', photoUrl: '' },
        { id: '5', name: 'Sanjay Singh', position: 'MP', casesCount: 1, status: 'Bail', photoUrl: '' },
        { id: '6', name: 'K. Kavitha', position: 'MLC', casesCount: 1, status: 'Arrested', photoUrl: '' },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Persons of Interest</h1>
                        <p className="text-slate-600">Politicians, officials, and individuals involved in reported cases</p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <Input placeholder="Search persons..." className="pl-9" />
                        </div>
                        <Button>Filter</Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {persons.map(p => <PersonCard key={p.id} person={p} />)}
                </div>
            </div>
        </div>
    );
}
