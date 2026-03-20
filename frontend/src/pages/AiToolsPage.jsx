import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ToolCard from '../components/ToolCard';
import ToolWorkspace from '../components/ToolWorkspace';

export default function AiToolsPage() {
  const [tools, setTools] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTool, setSelectedTool] = useState(null);

  useEffect(() => {
    // Fetch tools from your backend API
    axios.get('http://localhost:5000/api/tools')
      .then(res => setTools(res.data))
      .catch(err => console.error('Error fetching tools:', err));
  }, []);

  const filteredTools = tools.filter(tool => 
    tool.name.toLowerCase().includes(search.toLowerCase()) || 
    tool.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 2rem' }}>
      <h1 style={{ fontWeight: '800', marginBottom: '8px', fontSize: '2.1rem' }}>🤖 AI Tools Hub</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        All your favorite AI tools in one place, powered by Gemini 2.5 Flash. No need to search the web anymore!
      </p>
      
      {!selectedTool ? (
        <>
          <input 
            type="text" 
            placeholder="Search AI tools by name or category..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              width: '100%', padding: '16px 20px', marginBottom: '2rem', 
              borderRadius: '12px', border: '1.5px solid var(--border)', fontSize: '1rem',
              outline: 'none', transition: 'all 0.2s', boxShadow: 'var(--shadow-sm)'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} onClick={() => setSelectedTool(tool)} />
            ))}
          </div>
        </>
      ) : (
        <ToolWorkspace tool={selectedTool} onBack={() => setSelectedTool(null)} />
      )}
    </div>
  );
}
