import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Table, TableHeader, TableColumn,
  TableBody, TableRow, TableCell, Spinner,
} from '@heroui/react';

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/leads')
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(data => setLeads(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="leads-page">
      <div className="leads-page__container">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h1 className="leads-page__title">Leads</h1>
          {!loading && !error && (
            <p className="leads-page__count">
              {leads.length} record{leads.length !== 1 ? 's' : ''}
            </p>
          )}
        </motion.div>

        {loading && (
          <div className="flex justify-center py-16">
            <Spinner size="lg" color="warning" label="Loading…" />
          </div>
        )}

        {error && (
          <p className="leads-page__state leads-page__state--error">Error: {error}</p>
        )}

        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          >
            <Table
              aria-label="Leads table"
              classNames={{
                wrapper: 'bg-white/5 backdrop-blur border border-white/10 rounded-xl',
                th: 'bg-[#c9a84c]/20 text-[#c9a84c] uppercase text-xs tracking-wider',
                td: 'text-white/80 py-3',
                tr: 'hover:bg-white/5 transition-colors',
              }}
            >
              <TableHeader>
                <TableColumn>Name</TableColumn>
                <TableColumn>Email</TableColumn>
                <TableColumn>Phone</TableColumn>
                <TableColumn>Message</TableColumn>
              </TableHeader>
              <TableBody emptyContent="No leads yet.">
                {leads.map((lead, i) => (
                  <TableRow key={lead.id ?? i}>
                    <TableCell>{lead.name || '—'}</TableCell>
                    <TableCell>
                      {lead.email
                        ? <a href={`mailto:${lead.email}`} className="text-[#c9a84c] hover:underline">{lead.email}</a>
                        : '—'}
                    </TableCell>
                    <TableCell>{lead.phone || '—'}</TableCell>
                    <TableCell>{lead.message || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>
        )}

      </div>
    </div>
  );
}
