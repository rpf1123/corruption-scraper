import { db } from './index';
import { cases, persons } from './schema';
import { desc, eq, ilike } from 'drizzle-orm';

export async function getRecentCases(limit = 10) {
    return db.select().from(cases).orderBy(desc(cases.updatedAt)).limit(limit);
}

export async function searchCases(query: string) {
    return db.select().from(cases).where(ilike(cases.title, `%${query}%`));
}

export async function getPersonById(id: string) {
    return db.query.persons.findFirst({
        where: eq(persons.id, id),
        with: {
            cases: {
                with: {
                    case: true
                }
            },
            positions: true
        }
    });
}
