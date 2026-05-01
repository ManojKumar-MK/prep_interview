import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { getQuestions } from '../db/dbService';

export default function DsaModule() {
  const [questions, setQuestions] = useState([]);
  const [selectedQId, setSelectedQId] = useState(null);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [testResults, setTestResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    getQuestions('dsa').then(data => {
      setQuestions(data);
      if (data.length > 0) {
        setSelectedQId(data[0].id);
        setCode(data[0].starterCode['javascript'] || '');
      }
    }).catch(console.error);
  }, []);

  const q = questions.find(item => item.id === selectedQId);

  const handleSelectQuestion = (question) => {
    setSelectedQId(question.id);
    setCode(question.starterCode[language] || '');
    setTestResults([]);
  };

  if (!q) return <div className="flex-center" style={{ height: '60vh', color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: 600 }}>Loading problems...</div>;

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setCode(q.starterCode[lang] || '');
  };

  const runCode = async () => {
    setIsLoading(true);
    const newResults = [];
    
    const versionMap = { javascript: '18.15.0', python: '3.10.0' };
    
    for (let i = 0; i < q.testCases.length; i++) {
      const tc = q.testCases[i];
      try {
        const res = await fetch('https://emkc.org/api/v2/piston/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language,
            version: versionMap[language],
            files: [{ content: code }],
            stdin: tc.input
          })
        });
        const data = await res.json();
        const runOut = data.run ? data.run.output.trim() : 'Error';
        const passed = runOut === tc.expectedOutput;
        
        newResults.push({
          input: tc.input,
          expected: tc.expectedOutput,
          actual: runOut,
          passed
        });
      } catch (err) {
        newResults.push({
          input: tc.input,
          expected: tc.expectedOutput,
          actual: 'Error: ' + err.message,
          passed: false
        });
      }
    }
    
    setTestResults(newResults);
    setIsLoading(false);
  };

  return (
    <div className="main-content animate-fade-in" style={{ display: 'flex', gap: '0', padding: '0', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Problem Sidebar */}
      <div className="glass" style={{ 
        width: isSidebarOpen ? '300px' : '0', 
        minWidth: isSidebarOpen ? '300px' : '0',
        transition: 'all 0.3s ease',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border-subtle)'
      }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Problems</h3>
          <button onClick={() => setIsSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          {questions.map(item => (
            <div 
              key={item.id}
              onClick={() => handleSelectQuestion(item)}
              style={{
                padding: '1rem',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                marginBottom: '0.5rem',
                background: selectedQId === item.id ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                border: `1px solid ${selectedQId === item.id ? 'var(--primary)' : 'transparent'}`,
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = selectedQId === item.id ? 'var(--primary-glow)' : 'var(--bg-surface-soft)'}
              onMouseOut={(e) => e.currentTarget.style.background = selectedQId === item.id ? 'var(--primary-soft)' : 'transparent'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.title}</span>
                <span style={{ 
                  fontSize: '0.7rem', 
                  padding: '1px 6px', 
                  borderRadius: '4px',
                  background: item.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                  color: item.difficulty === 'Easy' ? '#059669' : '#d97706'
                }}>{item.difficulty}</span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.category}</span>
            </div>
          ))}
        </div>
      </div>

      {!isSidebarOpen && (
        <button 
          onClick={() => setIsSidebarOpen(true)}
          style={{
            position: 'absolute',
            left: '1rem',
            top: '5rem',
            zIndex: 10,
            background: 'var(--primary-color)',
            color: '#fff',
            border: 'none',
            borderRadius: '50%',
            width: '2.5rem',
            height: '2.5rem',
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
          }}
        >☰</button>
      )}

      {/* Main Area */}
      <div style={{ flex: 1, display: 'flex', gap: '0', overflow: 'hidden' }}>
        {/* Left Pane - Description */}
        <div className="glass" style={{ 
          width: '400px', 
          minWidth: '350px',
          padding: '1.5rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem', 
          overflowY: 'auto',
          borderRight: '1px solid var(--border-subtle)',
          borderRadius: 0
        }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>{q.title}</h2>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', background: 'var(--primary-soft)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>{q.category}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--accent)', background: 'var(--accent-soft)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>{q.difficulty}</span>
          </div>
          <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', marginTop: '1rem', color: 'var(--text-muted)' }}>{q.description}</p>
        </div>

        {/* Right Pane - Editor & Console */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Editor Header */}
          <div style={{ padding: '0.75rem 1.5rem', background: 'var(--bg-surface-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
            <select value={language} onChange={handleLanguageChange} style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--border-subtle)', borderRadius: '0.4rem', cursor: 'pointer' }}>
              <option value="javascript">JavaScript (Node 18)</option>
              <option value="python">Python (3.10)</option>
            </select>
            <button 
              className="btn-primary" 
              onClick={runCode} 
              disabled={isLoading}
              style={{ padding: '0.4rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin">◌</span>
                  Running...
                </>
              ) : 'Run Code'}
            </button>
          </div>
          
          {/* Editor Container */}
          <div style={{ flex: 1, position: 'relative' }}>
            <Editor
              height="100%"
              theme="vs-dark"
              language={language}
              value={code}
              onChange={setCode}
              options={{ 
                minimap: { enabled: false }, 
                fontSize: 14,
                padding: { top: 16 },
                scrollbar: { vertical: 'visible', horizontal: 'visible' },
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                readOnly: false,
                automaticLayout: true
              }}
            />
          </div>
          
          {/* Terminal / Results */}
          <div className="glass" style={{ 
            height: '35%', 
            padding: '1.5rem', 
            background: 'var(--bg-surface)', 
            borderTop: '2px solid var(--border-subtle)',
            overflowY: 'auto',
            borderRadius: 0
          }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></span>
              Test Results
            </div>
            
            {testResults.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {testResults.map((res, i) => (
                  <div key={i} style={{ 
                    background: 'var(--bg-surface-soft)', 
                    borderRadius: '0.5rem', 
                    padding: '1rem',
                    borderLeft: `4px solid ${res.passed ? '#10b981' : '#ef4444'}`
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 600 }}>Test Case {i + 1}</span>
                      <span style={{ color: res.passed ? '#10b981' : '#ef4444', fontWeight: 700 }}>
                        {res.passed ? 'PASSED' : 'FAILED'}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      <span>Input:</span> <span style={{ color: 'var(--text-main)', fontFamily: 'monospace' }}>{res.input}</span>
                      <span>Expected:</span> <span style={{ color: 'var(--text-main)', fontFamily: 'monospace' }}>{res.expected}</span>
                      <span>Actual:</span> <span style={{ color: res.passed ? '#10b981' : '#ef4444', fontFamily: 'monospace' }}>{res.actual}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>
                Run your code to see the test case evaluation.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
