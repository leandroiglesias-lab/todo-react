// In-memory store — persists while the server is running
const leadsStore = [];

export async function GET() {
  return Response.json(leadsStore);
}

export async function POST(request) {
  try {
    const lead = await request.json();
    lead.id = Date.now();
    leadsStore.push(lead);
    return Response.json(lead, { status: 201 });
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}
