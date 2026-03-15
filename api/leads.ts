import { neon } from '@neondatabase/serverless';

export default async function handler(req: any, res: any) {
    const sql = neon(process.env.DATABASE_URL || '');

    // Fonction pour s'assurer que la table existe
    const ensureTable = async () => {
        await sql`
            CREATE TABLE IF NOT EXISTS leads (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                email TEXT,
                phone TEXT,
                service TEXT,
                description TEXT,
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
        `;
    };

    if (req.method === 'POST') {
        const { name, email, phone, service, description } = req.body;
        try {
            await sql`
                INSERT INTO leads (name, email, phone, service, description)
                VALUES (${name}, ${email}, ${phone}, ${service}, ${description})
            `;
            return res.status(200).json({ success: true });
        } catch (error: any) {
            if (error.message.includes('relation "leads" does not exist')) {
                await ensureTable();
                await sql`
                    INSERT INTO leads (name, email, phone, service, description)
                    VALUES (${name}, ${email}, ${phone}, ${service}, ${description})
                `;
                return res.status(200).json({ success: true });
            }
            console.error('Insert error:', error);
            return res.status(500).json({ error: 'Database error', details: error.message });
        }
    }

    if (req.method === 'GET') {
        const { password } = req.query;
        if (password !== 'aidal2026') return res.status(401).json({ error: 'Unauthorized' });

        try {
            const data = await sql`SELECT * FROM leads ORDER BY created_at DESC`;
            return res.status(200).json(data);
        } catch (error: any) {
            if (error.message.includes('relation "leads" does not exist')) {
                await ensureTable();
                return res.status(200).json([]);
            }
            console.error('Select error:', error);
            return res.status(500).json({ error: 'Database error', details: error.message });
        }
    }

    if (req.method === 'DELETE') {
        const { id, password } = req.query;
        if (password !== 'aidal2026') return res.status(401).json({ error: 'Unauthorized' });

        try {
            await sql`DELETE FROM leads WHERE id = ${id}`;
            return res.status(200).json({ success: true });
        } catch (error: any) {
            console.error('Delete error:', error);
            return res.status(500).json({ error: 'Database error', details: error.message });
        }
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
