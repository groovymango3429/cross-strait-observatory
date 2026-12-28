import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';

type SearchRecord = {
  title: string;
  description: string;
  href: string;
  category: string;
};

export default function SearchBox({ records }: { records: SearchRecord[] }) {
  const [query, setQuery] = useState('');
  const fuse = useMemo(
    () => new Fuse(records, { keys: ['title', 'description', 'category'], threshold: 0.35 }),
    [records],
  );
  const matches = query.trim() ? fuse.search(query).slice(0, 5).map(({ item }) => item) : [];

  return (
    <div className="search-box">
      <label htmlFor="observatory-search">Search research and topics</label>
      <input
        id="observatory-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try “semiconductors”"
        autoComplete="off"
      />
      {query.trim() && (
        <div className="search-results" aria-live="polite">
          {matches.length ? matches.map((item) => (
            <a key={item.href} href={item.href}>
              <span>{item.title}</span><small>{item.category}</small>
            </a>
          )) : <p>No matching research found.</p>}
        </div>
      )}
      <style>{`
        .search-box { position: relative; width: min(440px, 100%); }
        .search-box label { display: block; margin-bottom: 6px; color: #536472; font-size: .78rem; font-weight: 700; }
        .search-box input { width: 100%; padding: 11px 12px; border: 1px solid #c9d4db; border-radius: 3px; background: white; color: #172534; }
        .search-results { position: absolute; z-index: 4; top: 100%; right: 0; left: 0; background: white; border: 1px solid #d8e0e5; box-shadow: 0 8px 18px #17253419; }
        .search-results a { display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px; text-decoration: none; border-bottom: 1px solid #edf1f3; }
        .search-results a:hover { background: #f3f7f9; }
        .search-results small { color: #647384; white-space: nowrap; }
        .search-results p { margin: 0; padding: 12px; color: #647384; }
      `}</style>
    </div>
  );
}
