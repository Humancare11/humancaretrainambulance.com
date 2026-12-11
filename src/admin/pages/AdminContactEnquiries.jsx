import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const FILTER_OPTIONS = [
  ['all', 'All enquiries'],
  ['last_7_days', 'Last 7 days'],
  ['email_failed', 'Email failed'],
];
const FILTER_VALUES = new Set(FILTER_OPTIONS.map(([value]) => value));

function dateTime(value) {
  if (!value) return '—';
  const parsed = new Date(String(value).replace(' ', 'T'));
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString();
}

export default function AdminContactEnquiries() {
  const { apiRequest } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedFilter = searchParams.get('filter') || 'all';
  const filter = FILTER_VALUES.has(requestedFilter) ? requestedFilter : 'all';
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, total_pages: 0 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const query = new URLSearchParams({
          page: String(page),
          per_page: '20',
          filter,
          search: search.trim(),
        });
        const result = await apiRequest(`/backend/api/admin/contact-enquiries?${query}`, {
          signal: controller.signal,
        });
        if (!active) return;
        setItems(result.data || []);
        setPagination(result.pagination || { total: 0, total_pages: 0 });
      } catch (requestError) {
        if (active && requestError.name !== 'AbortError') setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    }, 200);
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [apiRequest, filter, page, search]);

  const changeFilter = (nextFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextFilter === 'all') nextParams.delete('filter');
    else nextParams.set('filter', nextFilter);
    setSearchParams(nextParams);
    setPage(1);
  };

  const openDetail = async (id) => {
    setSelectedId(id);
    setDetail(null);
    setDetailLoading(true);
    setError('');
    try {
      const result = await apiRequest(`/backend/api/admin/contact-enquiries/${id}`);
      setDetail(result.data);
    } catch (requestError) {
      setError(requestError.message);
      setSelectedId(null);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="adm-page">
      <div className="adm-page-heading">
        <div>
          <p className="adm-eyebrow">Customer requests</p>
          <h1>Contact Enquiries</h1>
          <p className="adm-muted">Review enquiries and email notification delivery.</p>
        </div>
        <span className="adm-enquiry-total">{pagination.total} total</span>
      </div>

      {error && <div className="adm-alert adm-alert-error" role="alert">{error}</div>}

      <section className="adm-card">
        <div className="adm-toolbar adm-enquiry-filters">
          <label className="adm-search-wrap">
            <span className="sr-only">Search enquiries by name, email or phone</span>
            <input
              className="adm-search-input"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search name, email or phone"
            />
          </label>
          <label className="sr-only" htmlFor="enquiry-filter">Filter enquiries</label>
          <select
            id="enquiry-filter"
            className="adm-select"
            value={filter}
            onChange={(event) => changeFilter(event.target.value)}
          >
            {FILTER_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>

        {loading ? <div className="adm-state" role="status">Loading enquiries…</div> : items.length === 0 ? (
          <div className="adm-empty"><h2>No enquiries found</h2><p>New website submissions will appear here.</p></div>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table adm-enquiry-table">
              <thead><tr><th>ID</th><th>Customer</th><th>Email</th><th>Phone</th><th>Service</th><th>Submitted</th><th>Email notification</th><th>Actions</th></tr></thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td><td>{item.name}</td><td>{item.email}</td><td>{item.phone}</td>
                    <td>{item.service}</td><td>{dateTime(item.created_at)}</td>
                    <td><span className={`adm-badge ${item.email_status}`}>{item.email_status}</span></td>
                    <td><button className="adm-btn adm-btn-secondary adm-btn-sm" type="button" onClick={() => openDetail(item.id)}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="adm-enquiry-pagination">
          <span className="adm-muted">Page {page} of {Math.max(1, pagination.total_pages || 0)}</span>
          <div>
            <button className="adm-btn adm-btn-secondary adm-btn-sm" type="button" disabled={page <= 1 || loading} onClick={() => setPage((value) => Math.max(1, value - 1))}>Previous</button>
            <button className="adm-btn adm-btn-secondary adm-btn-sm" type="button" disabled={loading || page >= pagination.total_pages} onClick={() => setPage((value) => value + 1)}>Next</button>
          </div>
        </div>
      </section>

      {selectedId !== null && (
        <div className="adm-enquiry-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedId(null); }}>
          <section className="adm-enquiry-detail adm-card" role="dialog" aria-modal="true" aria-labelledby="enquiry-detail-title">
            <div className="adm-card-header">
              <div><h2 id="enquiry-detail-title" className="adm-card-title">Enquiry #{selectedId}</h2><p className="adm-muted">Customer submission details</p></div>
              <button className="adm-btn adm-btn-secondary adm-btn-sm" type="button" onClick={() => setSelectedId(null)}>Close</button>
            </div>
            {detailLoading || !detail ? <div className="adm-state" role="status">Loading enquiry…</div> : (
              <dl className="adm-enquiry-details">
                <div><dt>Customer name</dt><dd>{detail.name}</dd></div>
                <div><dt>Email address</dt><dd><a href={`mailto:${detail.email}`}>{detail.email}</a></dd></div>
                <div><dt>Phone</dt><dd><a href={`tel:${detail.phone}`}>{detail.phone}</a></dd></div>
                <div><dt>Service</dt><dd>{detail.service}</dd></div>
                <div><dt>Submitted</dt><dd>{dateTime(detail.created_at)}</dd></div>
                <div><dt>Email notification status</dt><dd>{detail.email_status}</dd></div>
                <div className="adm-enquiry-message"><dt>Customer message</dt><dd>{detail.message || 'No message provided.'}</dd></div>
              </dl>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
