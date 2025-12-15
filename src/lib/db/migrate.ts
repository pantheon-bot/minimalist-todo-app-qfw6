// Load environment variables from .env.local
import { config } from 'dotenv';
import { resolve } from 'path';
config({ path: resolve(process.cwd(), '.env.local') });

import { readFileSync } from 'fs';
import { join } from 'path';
import db from './db';
import { sql } from 'kysely';

async function runMigration() {
  try {
    console.log('Running database migration...');

    // Read the SQL file
    const migrationPath = join(__dirname, 'migrations', '001_create_todos.sql');
    const migrationSQL = readFileSync(migrationPath, 'utf-8');

    // Execute the migration
    await sql.raw(migrationSQL).execute(db);

    console.log('Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigration();
