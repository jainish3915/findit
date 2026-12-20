import React from 'react';

export default function SearchFilter({ filters, setFilters, categories }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const clear = () => setFilters({ search: '', category: 'All categories', type: 'All types', status: 'All status' });
  const hasFilters = filters.search || filters.category !== 'All categories' || filters.type !== 'All types' || filters.status !== 'All status';
  return <div className="filter-shell"><div className="filters"><label className="search-box"><span>⌕</span><input value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="Search by item name..." aria-label="Search by item name" /></label><select value={filters.category} onChange={(e) => update('category', e.target.value)} aria-label="Filter by category"><option>All categories</option>{categories.map((c) => <option key={c}>{c}</option>)}</select><select value={filters.type} onChange={(e) => update('type', e.target.value)} aria-label="Filter by type"><option>All types</option><option>Lost</option><option>Found</option></select><select value={filters.status} onChange={(e) => update('status', e.target.value)} aria-label="Filter by status"><option>All status</option><option>Active</option><option>Claimed</option></select>{hasFilters && <button className="clear-filter" onClick={clear}>Clear</button>}</div><div className="filter-caption"><span><i className="live-dot" />Live community board</span><span>Search updates automatically</span></div></div>;
}
