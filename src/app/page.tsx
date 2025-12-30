import Header from '@/components/header';
import SearchBar from '@/components/search-bar';
import CaseCard from '@/components/case-card';
import PersonCard from '@/components/person-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, TrendingUp, Users, FileText, Building2 } from 'lucide-react';

export default function Home() {
  // Mock data for initial render
  const recentCases = [
    { id: '1', title: 'Delhi Liquor Policy Case', type: 'Scam', status: 'Under Investigation', amount: '₹100 Crore', date: '2023-11-15' },
    { id: '2', title: 'Teacher Recruitment Scam', type: 'Bribery', status: 'Chargesheeted', amount: '₹50 Crore', date: '2023-08-20' },
    { id: '3', title: 'Mining Lease Allotment Fraud', type: 'Fraud', status: 'Alleged', amount: '₹500 Crore', date: '2024-01-05' },
    { id: '4', title: 'Irrigation Project Irregularities', type: 'Embezzlement', status: 'Under Investigation', amount: '₹1200 Crore', date: '2023-12-10' },
  ];

  const featuredPersons = [
    { id: '1', name: 'Arvind Kejriwal', position: 'Chief Minister', casesCount: 1, status: 'Active', photoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Arvind_Kejriwal_%28cropped%29.jpg/220px-Arvind_Kejriwal_%28cropped%29.jpg' }, // Placeholder
    { id: '2', name: 'Hemant Soren', position: 'Former CM', casesCount: 2, status: 'Arrested', photoUrl: '' },
    { id: '3', name: 'Lalu Prasad Yadav', position: 'Former CM', casesCount: 5, status: 'Convicted', photoUrl: '' },
    { id: '4', name: 'Manish Sisodia', position: 'Former Dy CM', casesCount: 1, status: 'In Custody', photoUrl: '' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-900 via-blue-800 to-slate-900 text-white pt-20 pb-32 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Tracking Corruption in <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-green-400">India</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            A comprehensive database of corruption cases, alleged scams, and involved entities.
            Powered by AI to aggregate data from public news sources.
          </p>

          <div className="mb-12">
            <SearchBar />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/10">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-red-400" />
              <div className="text-3xl font-bold">1,240</div>
              <div className="text-blue-200 text-sm">Active Cases</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/10">
              <Users className="w-8 h-8 mx-auto mb-2 text-indigo-400" />
              <div className="text-3xl font-bold">850</div>
              <div className="text-blue-200 text-sm">Persons Involved</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/10">
              <Building2 className="w-8 h-8 mx-auto mb-2 text-amber-400" />
              <div className="text-3xl font-bold">₹2.4L Cr</div>
              <div className="text-blue-200 text-sm">Alleged Amount</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/10">
              <FileText className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <div className="text-3xl font-bold">15K+</div>
              <div className="text-blue-200 text-sm">Articles Scanned</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Cases */}
      <section className="py-20 container mx-auto px-4 -mt-20 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Recent Cases</h2>
          <Link href="/cases">
            <Button variant="ghost" className="text-blue-700 hover:text-blue-900">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentCases.map(c => <CaseCard key={c.id} caseData={c} />)}
        </div>
      </section>

      {/* Featured Parsons */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Featured Profiles</h2>
            <Link href="/persons">
              <Button variant="ghost" className="text-blue-700 hover:text-blue-900">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPersons.map(p => <PersonCard key={p.id} person={p} />)}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="font-bold text-xl text-white mb-4">Corruption Tracker</div>
            <p className="max-w-sm">
              Open source platform aggregating public information about corruption cases in India.
              Data is automatically scraped and processed by AI.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/sources" className="hover:text-white">Data Sources</Link></li>
              <li><Link href="/methodology" className="hover:text-white">Methodology</Link></li>
              <li><Link href="/api-docs" className="hover:text-white">API</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Use</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 pt-8 mt-8 border-t border-slate-800 text-center text-sm">
          © 2024 Corruption Tracker. All data is scraped from public news sources.
        </div>
      </footer>
    </div>
  );
}
