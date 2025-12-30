import { pgTable, uuid, text, timestamp, boolean, decimal, date, jsonb, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// News Sources
export const sources = pgTable('sources', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    baseUrl: text('base_url').notNull(),
    scraperConfig: jsonb('scraper_config').notNull(), // CSS selectors, rules
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow(),
});

// Scraped Articles
export const articles = pgTable('articles', {
    id: uuid('id').primaryKey().defaultRandom(),
    sourceId: uuid('source_id').references(() => sources.id),
    url: text('url').notNull().unique(),
    title: text('title').notNull(),
    content: text('content'),
    publishedAt: timestamp('published_at'),
    scrapedAt: timestamp('scraped_at').defaultNow(),
    isCorruptionRelated: boolean('is_corruption_related'),
    aiConfidence: decimal('ai_confidence'),
    aiExtractedData: jsonb('ai_extracted_data'),
    status: text('status').default('pending'), // pending, processed, rejected
}, (table) => ({
    searchIdx: index('articles_search_idx').using('gin', table.title),
}));

// Persons
export const persons = pgTable('persons', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    aliases: text('aliases').array(),
    photoUrl: text('photo_url'),
    dateOfBirth: date('date_of_birth'),
    gender: text('gender'),
    bio: text('bio'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Organizations
export const organizations = pgTable('organizations', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    type: text('type').notNull(), // political_party, government, corporate, ngo
    parentOrgId: uuid('parent_org_id'),
    logoUrl: text('logo_url'),
    createdAt: timestamp('created_at').defaultNow(),
});

// Positions
export const positions = pgTable('positions', {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id').references(() => persons.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    organizationId: uuid('organization_id').references(() => organizations.id),
    startDate: date('start_date'),
    endDate: date('end_date'),
    isCurrent: boolean('is_current').default(false),
});

// Cases
export const cases = pgTable('cases', {
    id: uuid('id').primaryKey().defaultRandom(),
    title: text('title').notNull(),
    description: text('description'),
    caseType: text('case_type'), // bribery, embezzlement, fraud, scam
    allegedAmount: decimal('alleged_amount'),
    currency: text('currency').default('INR'),
    status: text('status'), // alleged, under_investigation, chargesheeted, convicted, acquitted
    jurisdiction: text('jurisdiction'),
    firstReportedAt: timestamp('first_reported_at'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Case-Person junction
export const casePersons = pgTable('case_persons', {
    id: uuid('id').primaryKey().defaultRandom(),
    caseId: uuid('case_id').references(() => cases.id, { onDelete: 'cascade' }),
    personId: uuid('person_id').references(() => persons.id, { onDelete: 'cascade' }),
    role: text('role').notNull(), // accused, witness, complainant, beneficiary
});

// Case-Organization junction
export const caseOrganizations = pgTable('case_organizations', {
    id: uuid('id').primaryKey().defaultRandom(),
    caseId: uuid('case_id').references(() => cases.id, { onDelete: 'cascade' }),
    organizationId: uuid('organization_id').references(() => organizations.id, { onDelete: 'cascade' }),
    role: text('role').notNull(),
});

// Case Events (timeline)
export const caseEvents = pgTable('case_events', {
    id: uuid('id').primaryKey().defaultRandom(),
    caseId: uuid('case_id').references(() => cases.id, { onDelete: 'cascade' }),
    eventDate: date('event_date').notNull(),
    eventType: text('event_type'), // fir_filed, arrested, bail, chargesheet, verdict
    title: text('title').notNull(),
    description: text('description'),
    articleId: uuid('article_id').references(() => articles.id),
});

// Person Relationships
export const personRelationships = pgTable('person_relationships', {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id').references(() => persons.id, { onDelete: 'cascade' }),
    relatedPersonId: uuid('related_person_id').references(() => persons.id, { onDelete: 'cascade' }),
    relationshipType: text('relationship_type').notNull(), // family, business_partner, political_ally, co_accused
    description: text('description'),
});

// Evidence
export const evidence = pgTable('evidence', {
    id: uuid('id').primaryKey().defaultRandom(),
    caseId: uuid('case_id').references(() => cases.id, { onDelete: 'cascade' }),
    type: text('type').notNull(), // document, chargesheet, court_order
    title: text('title').notNull(),
    fileUrl: text('file_url'),
    externalUrl: text('external_url'),
    description: text('description'),
    uploadedAt: timestamp('uploaded_at').defaultNow(),
});

// Article-Case junction
export const articleCases = pgTable('article_cases', {
    articleId: uuid('article_id').references(() => articles.id, { onDelete: 'cascade' }),
    caseId: uuid('case_id').references(() => cases.id, { onDelete: 'cascade' }),
});

// Relations
export const articlesRelations = relations(articles, ({ one, many }) => ({
    source: one(sources, {
        fields: [articles.sourceId],
        references: [sources.id],
    }),
    caseEvents: many(caseEvents),
    articleCases: many(articleCases),
}));

export const casesRelations = relations(cases, ({ many }) => ({
    persons: many(casePersons),
    organizations: many(caseOrganizations),
    events: many(caseEvents),
    evidence: many(evidence),
    articles: many(articleCases),
}));

export const personsRelations = relations(persons, ({ many }) => ({
    positions: many(positions),
    cases: many(casePersons),
}));
