import Link from 'next/link';
import { Button } from './ui/button';
import { Search } from 'lucide-react';

export default function Header() {
    return (
        <header className="border-b bg-white">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-2xl text-blue-900 flex items-center gap-2">
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-sm uppercase tracking-wider">India</span>
                    Corruption Tracker
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                    <Link href="/cases" className="hover:text-blue-800 transition-colors">Cases</Link>
                    <Link href="/persons" className="hover:text-blue-800 transition-colors">Persons</Link>
                    <Link href="/organizations" className="hover:text-blue-800 transition-colors">Organizations</Link>
                    <Link href="/graph" className="hover:text-blue-800 transition-colors">Visual Graph</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Search className="w-5 h-5" />
                    </Button>
                    <Link href="/admin">
                        <Button variant="outline" size="sm">Log In</Button>
                    </Link>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">Report Case</Button>
                </div>
            </div>
        </header>
    );
}
