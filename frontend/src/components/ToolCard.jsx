import React from 'react';

export default function ToolCard({ tool, onClick }) {
  return (
    <div 
      className="category-card"
      onClick={onClick}
      style={{ alignItems: 'flex-start', textAlign: 'left', padding: '1.75rem', gap: '0.5rem' }}
    >
      <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>
        {tool.category}
      </div>
      <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', color: 'var(--text)', fontFamily: 'Outfit, sans-serif' }}>
        {tool.name}
      </h3>
      <p style={{ margin: '0 0 16px 0', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
        {tool.description}
      </p>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: 'auto' }}>
        <span style={{ color: 'var(--accent)' }}>⚡</span> Used {tool.usage_count} times
      </div>
    </div>
  );
}
