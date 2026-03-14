'use client';

import { useState, useMemo } from 'react';
import * as GuruIcons from '@amyths/guru-react-icons';
import { Search, Copy, Check } from 'lucide-react';

export default function Home() {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter icons based on search
  const icons = useMemo(() => {
    return Object.entries(GuruIcons)
      .filter(([name]) => 
        name.toLowerCase().includes(search.toLowerCase()) && 
        name !== 'IconBase' // Exclude base component
      )
      .sort(([a], [b]) => a.localeCompare(b));
  }, [search]);

  const copyToClipboard = (iconName: string) => {
    const code = `import { ${iconName} } from 'guru-react-icons';\n\n<${iconName} size={48} color="#f59e0b" />`;
    navigator.clipboard.writeText(code);
    setCopiedId(iconName);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="container">
      <header style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h1>Guru React Icons</h1>
        <p className="subtitle">Premium, professional icon library for spiritual and clean branding.</p>
      </header>

      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search icons... (e.g. Master, Simple)" 
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="icon-grid">
        {icons.map(([name, IconComponent]) => (
          <div key={name} className="icon-card" onClick={() => copyToClipboard(name)}>
            {/* @ts-ignore */}
            <IconComponent size={64} style={{ color: 'var(--primary)' }} />
            <span className="icon-name">{name}</span>
            <button className="copy-button">
              {copiedId === name ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
        ))}
      </div>

      {icons.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
          No icons found matching "{search}"
        </div>
      )}

      {copiedId && (
        <div className="toast">
          Import code copied to clipboard!
        </div>
      )}

      <footer style={{ marginTop: '8rem', textAlign: 'center', color: '#64748b', paddingBottom: '4rem' }}>
        <p>Built with ❤️ for Guru React Icons</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
          npm install guru-react-icons
        </p>
      </footer>
    </main>
  );
}
