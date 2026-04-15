import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

const customStyles = `
.competitor-panel {
  margin-top: 2rem;
  padding: 1.5rem;
}

.competitor-panel h3 {
  margin-bottom: 1.5rem;
  display: flex !important;
  align-items: center;
  gap: 10px;
}

.niche-badge {
  background: var(--primary-accent, #6366f1);
  color: white;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: 500;
}

.competitor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.competitor-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.25rem;
  transition: transform 0.2s;
}

.competitor-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.08);
}

.competitor-card h4 {
  margin-top: 0;
  color: var(--primary-accent, #6366f1);
  font-size: 1.1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.5rem;
  margin-bottom: 0.75rem;
}

.comp-info p {
  font-size: 0.85rem;
  margin: 0.5rem 0;
  line-height: 1.4;
}

.comp-action {
  color: #10b981;
  font-weight: 500;
  margin-top: 1rem !important;
  background: rgba(16, 185, 129, 0.1);
  padding: 8px;
  border-radius: 6px;
}
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = customStyles;
document.head.appendChild(styleSheet);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
