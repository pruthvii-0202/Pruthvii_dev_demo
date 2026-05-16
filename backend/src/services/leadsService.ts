import { db } from '../db';
import * as csv from 'fast-csv';
import fs from 'fs';

export const importLeadsService = async (file: Express.Multer.File, tenant_id: string, agent_id: string) => {
  return new Promise((resolve, reject) => {
    const leads: any[] = [];
    fs.createReadStream(file.path)
      .pipe(csv.parse({ headers: true }))
      .on('error', (error) => reject(error))
      .on('data', (row) => {
        if (!row.name || !row.phone || !row.email) {
          reject({ error: 'Missing required fields.' });
        }
        leads.push({
          tenant_id,
          agent_id,
          name: row.name,
          phone: row.phone,
          email: row.email,
          status: 'new'
        });
      })
      .on('end', async () => {
        const insertedCount = await db('leads').insert(leads);
        resolve(insertedCount);
      });
  });
};