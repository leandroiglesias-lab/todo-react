import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'leads.json');

function readLeads() {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    if (!fs.existsSync(DB_PATH)) return [];
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function writeLeads(leads) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(leads, null, 2), 'utf-8');
}

export async function GET() {
  return Response.json(readLeads());
}

export async function POST(request) {
  try {
    const lead = await request.json();
    lead.id = Date.now();
    lead.createdAt = new Date().toISOString();
    const leads = readLeads();
    leads.push(lead);
    writeLeads(leads);
    return Response.json(lead, { status: 201 });
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}
