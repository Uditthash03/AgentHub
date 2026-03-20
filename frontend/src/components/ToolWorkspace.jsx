import React, { useState } from 'react';
import axios from 'axios';
import { marked } from 'marked';

export default function ToolWorkspace({ tool, onBack }) {
  const [inputData, setInputData] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExecute = async () => {
    if (!inputData.trim()) {
      setError('Please provide some input context to generate a result.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult('');
    
    // This dynamically forces Gemini to act strictly as the selected tool
    const prompt = `You are the "${tool.name}" AI tool.
Description of your capability: ${tool.description}

Complete the following user request perfectly. Return ONLY the final generated content.
User Input:
${inputData}`;

    try {
      const res = await axios.post(`http://localhost:5000/api/tools/${tool.id}/execute`, { prompt });
      setResult(res.data.result);
      tool.usage_count += 1; // optimistically update usage
    } catch (err) {
      setError('Failed to generate response. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--surface)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1.5px solid var(--border)', boxShadow: 'var(--shadow)' }}>
      <button 
        onClick={onBack}
        style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginBottom: '1.5rem', padding: 0, fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}
      >
        ← Back to Tools
      </button>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', color: 'var(--text)', fontFamily: 'Outfit, sans-serif' }}>{tool.name}</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1.05rem' }}>{tool.description}</p>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: 'var(--text)' }}>
          Provide Details / Input Context:
        </label>
        <textarea 
          placeholder={`Enter your details here for the ${tool.name}...`}
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
          style={{ 
            width: '100%', minHeight: '160px', padding: '16px', borderRadius: '12px', 
            border: '1.5px solid var(--border)', fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical',
            outline: 'none', transition: 'border-color 0.2s', background: 'var(--bg)'
          }}
        />
        {error && <p style={{ color: 'var(--danger)', marginTop: '8px', fontSize: '0.9rem', fontWeight: '500' }}>{error}</p>}
      </div>

      <button 
        onClick={handleExecute}
        disabled={loading}
        className="btn btn-primary-solid"
        style={{ padding: '14px 28px', fontSize: '1rem' }}
      >
        {loading ? (
          <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Generating...</>
        ) : '✨ Generate Result'}
      </button>

      {result && (
        <div style={{ marginTop: '2.5rem', animation: 'fadeInUp 0.4s ease-out' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text)', fontFamily: 'Outfit, sans-serif' }}>Generated Result:</h3>
          <div 
            className="playground-result"
            style={{ marginTop: 0 }}
            dangerouslySetInnerHTML={{ __html: marked(result) }}
          />
          <button 
            className="btn btn-outline"
            onClick={() => {
              navigator.clipboard.writeText(result);
              alert('Copied to clipboard!');
            }}
            style={{ marginTop: '1rem', width: 'auto' }}
          >
            📋 Copy to Clipboard
          </button>
        </div>
      )}
    </div>
  );
}
