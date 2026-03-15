import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.VITE_DATABASE_URL || import.meta.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn('DATABASE_URL missing! Check your environment variables.');
}

export const sql = neon(databaseUrl || '');
