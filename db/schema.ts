import { pgTable, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const coverLetters = pgTable('cover_letters', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 256 }).notNull(), // Clerk User ID
  jobDescription: text('job_description').notNull(),
  resumeContent: text('resume_content'),
  generatedText: text('generated_text').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
