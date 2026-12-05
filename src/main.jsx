import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import NotFound from './NotFound.jsx';
import './index.css';

const rootElement = document.getElementById('root');

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error) {
    console.error('Portfolio render error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return React.createElement(
      'main',
      {
        style: {
          minHeight: '100vh',
          display: 'grid',
          alignContent: 'center',
          justifyItems: 'center',
          gap: '14px',
          padding: '48px 24px',
          boxSizing: 'border-box',
          background: '#101d36',
          color: '#f4f0e8',
          fontFamily: 'Arial, sans-serif',
          textAlign: 'center'
        }
      },
      React.createElement('strong', { style: { color: '#f4d35e', letterSpacing: '.18em' } }, 'RAHUL ✳'),
      React.createElement('h1', null, 'The page hit an error.'),
      React.createElement('p', null, 'Please share this technical detail so it can be fixed:'),
      React.createElement('pre', {
        style: {
          maxWidth: 'min(760px, 100%)',
          maxHeight: '32vh',
          overflow: 'auto',
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
          padding: '16px',
          background: '#0b1426',
          border: '1px solid #34435f',
          color: '#f4d35e',
          textAlign: 'left',
          fontSize: '12px'
        }
      }, String(this.state.error)),
      React.createElement('a', {
        href: '/',
        style: {
          marginTop: '8px',
          padding: '13px 20px',
          background: '#f4d35e',
          color: '#172034',
          fontWeight: 800,
          textDecoration: 'none',
          letterSpacing: '.08em'
        }
      }, 'BACK TO HOME')
    );
  }
}

if (!rootElement) {
  document.body.textContent = 'App root element not found. Check index.html.';
} else {
  let path = window.location.pathname || '/';
  while (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  const isHomePage = path === '/' || path.toLowerCase() === '/index.html';
  const Page = isHomePage ? App : NotFound;

  createRoot(rootElement).render(
    React.createElement(
      AppErrorBoundary,
      null,
      React.createElement(Page)
    )
  );
}