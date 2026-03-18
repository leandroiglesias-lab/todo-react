'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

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
          className="leads-page__header"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <h1 className="leads-page__title">Leads</h1>
          {!loading && !error && (
            <span className="leads-page__badge">
              {leads.length} record{leads.length !== 1 ? 's' : ''}
            </span>
          )}
        </motion.div>

        {loading && (
          <div className="leads-page__spinner-wrap">
            <span className="leads-page__spinner" />
            <span className="leads-page__spinner-label">Loading…</span>
          </div>
        )}

        {error && (
          <p className="leads-page__state leads-page__state--error">⚠ Error: {error}</p>
        )}

        {!loading && !error && leads.length === 0 && (
          <motion.div
            className="leads-page__empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <span className="leads-page__empty-icon">📋</span>
            <p>No leads yet. Submit the form on the home page to see records here.</p>
          </motion.div>
        )}

        {!loading && !error && leads.length > 0 && (
          <motion.div
            className="leads-page__table-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <table className="leads-page__table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, i) => (
                  <motion.tr
                    key={lead.id ?? i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <td className="leads-page__td--num">{i + 1}</td>
                    <td className="leads-page__td--name">{lead.name || '—'}</td>
                    <td>
                      {lead.email
                        ? <a href={`mailto:${lead.email}`} className="leads-page__email">{lead.email}</a>
                        : '—'}
                    </td>
                    <td>{lead.phone || '—'}</td>
                    <td className="leads-page__td--msg">{lead.message || '—'}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

      </div>
    </div>
  );
}
