import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

async function main() {
    try {
        console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Found' : 'Missing');

        const connectionString = process.env.DATABASE_URL;
        const pool = new Pool({ connectionString });
        const adapter = new PrismaPg(pool);
        const prisma = new PrismaClient({ adapter });

        console.log('Connecting...');
        await prisma.$connect();
        console.log('Connected successfully!');

        // Try a simple query
        const count = await prisma.item.count();
        console.log('Item count:', count);

        await prisma.$disconnect();
        await pool.end();
    } catch (e) {
        console.error('Connection failed:', e);
    }
}

main();
