import { NextResponse } from 'next/server';


export async function POST(req: Request) {
    try {
        const authHeader = req.headers.get('authorization');
        if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        // In a real scenario, this would trigger the python scraper via a subprocess or queue
        // For now, we'll simulate it or just return success

        return NextResponse.json({ success: true, message: 'Scraping triggered' });
    } catch {
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}
