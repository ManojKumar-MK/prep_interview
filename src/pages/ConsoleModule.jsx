import React, { useState, useRef, useEffect } from 'react';
import { Terminal, RotateCcw, ChevronRight } from 'lucide-react';

const COMMANDS = {
  help: {
    output: [
      '╔══════════════════════════════════════╗',
      '║         AVAILABLE COMMANDS           ║',
      '╚══════════════════════════════════════╝',
      '  req    → View system requirements',
      '  arch   → Design the architecture',
      '  db     → Database schema design',
      '  scale  → Scaling strategies',
      '  tradeoff → Discuss trade-offs',
      '  clear  → Clear the terminal',
      '  help   → Show this help menu',
    ]
  },
  req: {
    output: [
      '📋 REQUIREMENTS — URL Shortener',
      '─────────────────────────────────',
      '  ✓ Shorten URLs (e.g. short.ly/xYz)',
      '  ✓ Redirect short → original URL',
      '  ✓ Custom alias support',
      '  ✓ Expiration times',
      '  ✓ 100M+ URLs, high availability',
      '  ✓ ~1000 writes/sec, 10K reads/sec',
    ]
  },
  arch: {
    output: [
      '🏗  SYSTEM ARCHITECTURE',
      '─────────────────────────────────',
      '  Client → CDN → Load Balancer',
      '         ↓',
      '  API Gateway (Rate Limited)',
      '         ↓',
      '  App Servers (Stateless)',
      '    ↙         ↘',
      '  Redis Cache   DB (Cassandra)',
      '  (Hot URLs)    (Persistent)',
    ]
  },
  db: {
    output: [
      '🗄  DATABASE SCHEMA',
      '─────────────────────────────────',
      '  Table: urls',
      '  ┌──────────────┬──────────────┐',
      '  │ short_alias  │ VARCHAR(8) PK│',
      '  │ original_url │ TEXT         │',
      '  │ user_id      │ UUID         │',
      '  │ created_at   │ TIMESTAMP    │',
      '  │ expires_at   │ TIMESTAMP    │',
      '  │ click_count  │ BIGINT       │',
      '  └──────────────┴──────────────┘',
    ]
  },
  scale: {
    output: [
      '📈 SCALING STRATEGIES',
      '─────────────────────────────────',
      '  • Horizontal scaling of app servers',
      '  • DB sharding by short_alias hash',
      '  • Read replicas for redirect queries',
      '  • CDN layer for zero-latency hits',
      '  • Consistent hashing for cache nodes',
      '  • Async counters for click tracking',
    ]
  },
  tradeoff: {
    output: [
      '⚖  TRADE-OFFS DISCUSSED',
      '─────────────────────────────────',
      '  SQL vs NoSQL:',
      '    → Cassandra: high write throughput',
      '    → Postgres: ACID but slower scales',
      '',
      '  Hashing strategy:',
      '    → MD5 truncated vs Base62 counter',
      '    → Counter: sequential, predictable',
      '    → Hashing: random, collision risk',
    ]
  },
  clear: { output: null }
};

export default function ConsoleModule() {
  const [history, setHistory] = useState([
    { type: 'system', text: '▶  PrepPro System Design Console v2.0' },
    { type: 'system', text: '   Scenario: Design a URL Shortener (like bit.ly)' },
    { type: 'system', text: "   Type 'help' to see available commands." },
    { type: 'divider' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key !== 'Enter') return;
    const cmd = input.trim().toLowerCase();
    setInput('');

    const newEntries = [{ type: 'input', text: `> ${cmd}` }];

    if (cmd === 'clear') {
      setHistory([{ type: 'system', text: '   Terminal cleared.' }]);
      return;
    }

    if (!cmd) return;

    const found = COMMANDS[cmd];
    if (found) {
      found.output.forEach(line => newEntries.push({ type: 'output', text: line }));
    } else {
      newEntries.push({ type: 'error', text: `  bash: command not found: '${cmd}'. Type 'help'.` });
    }
    newEntries.push({ type: 'divider' });
    setHistory(prev => [...prev, ...newEntries]);
  };

  const handleClear = () => {
    setHistory([{ type: 'system', text: '   Terminal cleared. Type help to begin.' }]);
  };

  const colorMap = {
    system: 'var(--primary)',
    input: '#34d399',
    output: 'var(--text-main)',
    error: '#f87171',
    divider: 'var(--glass-border)',
  };

  return (
    <div style={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)', overflow: 'hidden' }}>
      {/* Top Bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem', background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--glass-border)', flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #1e293b, #334155)', color: '#34d399', boxShadow: '0 4px 12px rgba(52,211,153,0.2)' }}>
            <Terminal size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-main)' }}>System Design Console</div>
            <div style={{ fontSize: '0.75rem', color: '#34d399', fontFamily: 'monospace' }}>● LIVE — URL Shortener Scenario</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['#ef4444', '#f59e0b', '#34d399'].map((c, i) => (
            <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c, opacity: i === 0 ? 1 : 0.5 }} />
          ))}
        </div>
        <button onClick={handleClear} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-surface-soft)', border: '1px solid var(--glass-border)', color: 'var(--text-muted)', borderRadius: 'var(--radius-md)', padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
          <RotateCcw size={14} /> Clear
        </button>
      </div>

      {/* Terminal Body */}
      <div
        style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 2.5rem', background: '#0d1117', fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace', fontSize: '0.9rem', lineHeight: '1.8', cursor: 'text' }}
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((entry, i) => {
          if (entry.type === 'divider') {
            return <div key={i} style={{ borderTop: '1px dashed rgba(255,255,255,0.06)', margin: '0.5rem 0' }} />;
          }
          return (
            <div key={i} style={{ color: colorMap[entry.type] || '#e2e8f0', whiteSpace: 'pre', marginBottom: '2px' }}>
              {entry.text}
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2.5rem', background: '#0d1117', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
        <ChevronRight size={18} color="#34d399" style={{ flexShrink: 0 }} />
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleCommand}
          autoFocus
          placeholder="type a command..."
          style={{
            flex: 1, background: 'transparent', border: 'none',
            color: '#e2e8f0', outline: 'none',
            fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
            fontSize: '0.9rem', caretColor: '#34d399'
          }}
        />
      </div>
    </div>
  );
}
