'use client';

import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchBar() {
    const router = useRouter();
    const [query, setQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto w-full">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                    type="text"
                    placeholder="Search for politicians, officials, or cases..."
                    className="pl-12 pr-32 h-14 rounded-full shadow-lg border-0 bg-white/95 backdrop-blur text-lg"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <Button
                    type="submit"
                    className="absolute right-2 top-2 h-10 rounded-full bg-blue-800 hover:bg-blue-900 px-6"
                >
                    Search
                </Button>
            </div>
        </form>
    );
}
