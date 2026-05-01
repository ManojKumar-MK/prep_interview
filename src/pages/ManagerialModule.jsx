import React, { useState } from 'react';
import { MessageSquare, ChevronLeft, ChevronRight, CheckCircle, Lightbulb } from 'lucide-react';

const behavioralQs = [
  {
    q: "Tell me about a time you handled a difficult situation with a coworker.",
    tip: "Focus on empathy and communication. Highlight the outcome."
  },
  {
    q: "Describe a time when you failed. How did you handle it?",
    tip: "Show self-awareness and the lessons learned. Be specific."
  },
  {
    q: "Tell me about a project that required you to learn a new technology quickly.",
    tip: "Emphasize your learning strategy, speed, and the impact you delivered."
  },
  {
    q: "Describe a situation where you had to prioritize competing deadlines.",
    tip: "Use concrete examples showing your organizational and decision-making skills."
  },
  {
    q: "Tell me about a time you influenced a team decision without direct authority.",
    tip: "Show leadership through influence, data, and collaboration."
  }
];

export default function ManagerialModule() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [starForm, setStarForm] = useState({ s: '', t: '', a: '', r: '' });
  const [submitted, setSubmitted] = useState(false);

  const q = behavioralQs[currentIdx];

  const handleNext = () => {
    if (currentIdx + 1 < behavioralQs.length) {
      setCurrentIdx(c => c + 1);
      setStarForm({ s: '', t: '', a: '', r: '' });
      setSubmitted(false);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(c => c - 1);
      setStarForm({ s: '', t: '', a: '', r: '' });
      setSubmitted(false);
    }
  };

  const handleSubmit = () => setSubmitted(true);

  const starLabels = [
    { key: 's', label: 'S — Situation', placeholder: 'Set the scene. Provide context and background...', color: 'var(--primary)' },
    { key: 't', label: 'T — Task', placeholder: 'What was your specific responsibility or challenge?', color: 'var(--accent)' },
    { key: 'a', label: 'A — Action', placeholder: 'What exact steps did YOU take? Use "I", not "we".', color: 'hsl(142, 70%, 45%)' },
    { key: 'r', label: 'R — Result', placeholder: 'What was the quantifiable outcome? (e.g. 30% faster, $50K saved)', color: '#f59e0b' },
  ];

  return (
    <div className="main-content animate-fade-in" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div className="flex-center" style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #db2777, #9333ea)', boxShadow: '0 8px 20px -6px rgba(219,39,119,0.4)' }}>
            <MessageSquare size={28} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Behavioral Round</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>STAR Framework • Executive Presence</p>
          </div>
        </div>
        <div className="flex-center" style={{ gap: '0.75rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '0.75rem 1.5rem' }}>
          <span style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--primary)' }}>{currentIdx + 1}</span>
          <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>/ {behavioralQs.length}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="progress-container" style={{ marginBottom: '2.5rem' }}>
        <div className="progress-bar" style={{ width: `${((currentIdx + 1) / behavioralQs.length) * 100}%`, background: 'linear-gradient(90deg, #db2777, #9333ea)' }} />
      </div>

      {/* Question Card */}
      <div className="glass-panel" style={{ padding: '2.5rem 3rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
          <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(219,39,119,0.1)', color: '#db2777', flexShrink: 0, marginTop: '4px' }}>
            <MessageSquare size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Interview Question</p>
            <h2 style={{ fontSize: '1.5rem', lineHeight: '1.5', color: 'var(--text-main)', fontWeight: 700 }}>"{q.q}"</h2>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', background: 'rgba(245, 158, 11, 0.08)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
          <Lightbulb size={18} color="#f59e0b" />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>{q.tip}</span>
        </div>
      </div>

      {/* STAR Form */}
      {!submitted ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {starLabels.map(({ key, label, placeholder, color }) => (
            <div key={key} className="premium-card" style={{ padding: '1.75rem', borderLeft: `4px solid ${color}` }}>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 800, fontSize: '0.95rem', color }}>
                {label}
              </label>
              <textarea
                value={starForm[key]}
                onChange={e => setStarForm({ ...starForm, [key]: e.target.value })}
                placeholder={placeholder}
                rows={3}
                style={{
                  width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)', resize: 'vertical', fontFamily: 'inherit',
                  fontSize: '0.95rem', lineHeight: '1.6', outline: 'none',
                  transition: 'border-color 0.2s ease'
                }}
                onFocus={e => e.target.style.borderColor = color}
                onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
              />
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button className="btn btn-primary" onClick={handleSubmit} style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
              <CheckCircle size={18} /> Submit Response
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-panel animate-fade-in" style={{ padding: '3rem', textAlign: 'center' }}>
          <div className="flex-center" style={{ width: '72px', height: '72px', margin: '0 auto 1.5rem', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'hsl(142,70%,45%)' }}>
            <CheckCircle size={36} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Response Recorded</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1rem' }}>Review your answer below and proceed to the next question.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', marginBottom: '2rem' }}>
            {starLabels.map(({ key, label, color }) => (
              <div key={key} style={{ padding: '1.25rem', background: 'var(--bg-surface-soft)', borderRadius: 'var(--radius-lg)', borderLeft: `3px solid ${color}` }}>
                <p style={{ fontSize: '0.8rem', fontWeight: 800, color, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{label}</p>
                <p style={{ fontSize: '0.95rem', color: starForm[key] ? 'var(--text-main)' : 'var(--text-muted)', fontStyle: starForm[key] ? 'normal' : 'italic' }}>
                  {starForm[key] || 'Not answered'}
                </p>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary" onClick={() => setSubmitted(false)} style={{ marginRight: '1rem' }}>Edit Response</button>
          {currentIdx + 1 < behavioralQs.length && (
            <button className="btn btn-primary" onClick={handleNext} style={{ padding: '1rem 2rem' }}>Next Question →</button>
          )}
        </div>
      )}

      {/* Navigation */}
      {!submitted && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          <button className="btn btn-secondary" onClick={handlePrev} disabled={currentIdx === 0} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ChevronLeft size={18} /> Previous
          </button>
          <button className="btn btn-secondary" onClick={handleNext} disabled={currentIdx + 1 === behavioralQs.length} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Next <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
