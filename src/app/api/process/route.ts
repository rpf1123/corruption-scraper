import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { classifyArticle } from '@/lib/gemini';
import { eq } from 'drizzle-orm';

export async function POST() {
    try {
        // Fetch pending articles
        const pendingArticles = await db.select().from(articles).where(eq(articles.status, 'pending')).limit(5);

        for (const article of pendingArticles) {
            const result = await classifyArticle(article.title, article.content || '');

            if (result) {
                await db.update(articles)
                    .set({
                        isCorruptionRelated: result.isCorruptionRelated,
                        aiConfidence: result.confidence.toString(),
                        aiExtractedData: result,
                        status: 'processed'
                    })
                    .where(eq(articles.id, article.id));
            }
        }

        return NextResponse.json({ success: true, processed: pendingArticles.length });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, error: 'Processing failed' }, { status: 500 });
    }
}
