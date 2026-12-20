import React from 'react';

export default function SearchFilter({ filters, setFilters, categories }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  return <div className="filters"><div className="search-box"><span>⌕</span><input value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="Search by item name..." /></div><select value={filters.category} onChange={(e) => update('category', e.target.value)}><option>All categories</option>{categories.map((c) => <option key={c}>{c}</option>)}</select><select value={filters.type} onChange={(e) => update('type', e.target.value)}><option>All types</option><option>Lost</option><option>Found</option></select><select value={filters.status} onChange={(e) => update('status', e.target.value)}><option>All status</option><option>Active</option><option>Claimed</option></select></div>;
}
