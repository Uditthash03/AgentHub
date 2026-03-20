import React from 'react';

export default function AgentSkeleton() {
  return (
    <div className="agent-card skeleton-wrapper" style={{ cursor: 'default' }}>
      <div className="agent-card-header">
        <div className="skeleton-box" style={{ width: 48, height: 48, borderRadius: 12 }}></div>
        <div className="agent-card-info" style={{ width: '100%' }}>
          <div className="skeleton-box" style={{ width: '70%', height: 20, marginBottom: 8, borderRadius: 4 }}></div>
          <div className="skeleton-box" style={{ width: '40%', height: 16, borderRadius: 10 }}></div>
        </div>
      </div>
      
      <div className="skeleton-box" style={{ width: '100%', height: 14, marginTop: 16, borderRadius: 4 }}></div>
      <div className="skeleton-box" style={{ width: '90%', height: 14, marginTop: 8, borderRadius: 4 }}></div>
      
      <div className="agent-card-tags" style={{ marginTop: 24 }}>
        <div className="skeleton-box" style={{ width: 60, height: 24, borderRadius: 16 }}></div>
        <div className="skeleton-box" style={{ width: 80, height: 24, borderRadius: 16 }}></div>
      </div>
    </div>
  );
}
