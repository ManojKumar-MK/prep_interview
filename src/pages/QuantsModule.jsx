import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Brain, 
  BookOpen, 
  BarChart, 
  Database, 
  Zap, 
  X, 
  ChevronRight, 
  Timer, 
  Award,
  ChevronLeft
} from 'lucide-react';
import Lottie from 'lottie-react';
import loadingAnimation from '../assets/animations/loading.json';
import { getQuestions } from '../db/dbService';

export default function QuantsModule() {
  const [questions, setQuestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [points, setPoints] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [viewMode, setViewMode] = useState('practice');
  const [timer, setTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    getQuestions('quants').then(setQuestions).catch(console.error);
  }, []);

  useEffect(() => {
    let interval = null;
    if (isTimerActive) {
      interval = setInterval(() => setTimer(prev => prev + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerActive]);

  useEffect(() => {
    if (selectedCategory && !showResult) {
      setIsTimerActive(true);
    } else {
      setIsTimerActive(false);
    }
  }, [selectedCategory, showResult]);

  if (questions.length === 0) {
    return (
      <div className="flex-center" style={{ height: '80vh', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ width: '120px', height: '120px' }}>
          <Lottie animationData={loadingAnimation} loop={true} />
        </div>
        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}> Synchronizing Global Intelligence...</div>
      </div>
    );
  }

  const availableCategories = [...new Set(questions.map(q => q.category || 'General'))];
  
  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const handleOption = (idx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const q = filteredQuestions[currentIdx];
    const isCorrect = idx === q.correctOptionIndex;
    
    if (isCorrect) {
      setScore(s => s + 1);
      setPoints(p => p + (q.difficulty === 'Hard' ? 30 : q.difficulty === 'Medium' ? 20 : 10));
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < filteredQuestions.length) {
      setCurrentIdx(c => c + 1);
      setSelectedOpt(null);
    } else {
      setShowResult(true);
    }
  };

  const resetAssessment = () => {
    setSelectedCategory(null);
    setCurrentIdx(0);
    setScore(0);
    setPoints(0);
    setShowResult(false);
    setSelectedOpt(null);
    setTimer(0);
  };

  if (!selectedCategory) {
    return (
      <div className="animate-slide-up" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <header style={{ marginBottom: '4rem' }}>
          <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Quant Mastery.</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Select a specialized track to begin your elite quantitative assessment.</p>
        </header>

        <div className="grid-auto">
          {availableCategories.map((cat, i) => {
            const count = questions.filter(q => (q.category || 'General') === cat).length;
            return (
              <div key={cat} className="premium-card stagger-1" onClick={() => setSelectedCategory(cat)} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div className="flex-center" style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                    <Calculator size={32} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>{cat}</h3>
                    <p style={{ fontWeight: 600 }}>{count} Assessments Available</p>
                  </div>
                  <ChevronRight size={24} color="var(--primary)" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const filteredQuestions = questions.filter(q => (q.category || 'General') === selectedCategory);
  
  if (showResult) {
    return (
      <div className="flex-center animate-slide-up" style={{ height: '80vh', padding: '2rem' }}>
        <div className="glass-panel" style={{ maxWidth: '600px', width: '100%', padding: '4rem', textAlign: 'center' }}>
          <div className="flex-center" style={{ width: '80px', height: '80px', margin: '0 auto 2rem', background: 'var(--primary-soft)', borderRadius: '50%', color: 'var(--primary)' }}>
            <Award size={40} />
          </div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Assessment Complete</h2>
          <div className="flex-center" style={{ gap: '3rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>{score}/{filteredQuestions.length}</div>
              <p>Correct Answers</p>
            </div>
            <div style={{ width: '1px', height: '60px', background: 'var(--border-subtle)' }}></div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800 }} className="text-gradient">{points}</div>
              <p>Total Points</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={resetAssessment} style={{ width: '100%', padding: '1.25rem' }}>
            Return to Modules
          </button>
        </div>
      </div>
    );
  }

  const q = filteredQuestions[currentIdx];

  return (
    <div className="animate-slide-up" style={{ padding: '2rem', height: 'calc(100vh - 72px)', display: 'flex', flexDirection: 'column' }}>
      <header className="glass-panel" style={{ padding: '1.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button onClick={resetAssessment} aria-label="Go Back" className="btn btn-secondary flex-center" style={{ width: '44px', height: '44px', borderRadius: '12px' }}>
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>{selectedCategory}</h2>
            <p style={{ fontSize: '0.85rem' }}>Question {currentIdx + 1} of {filteredQuestions.length}</p>
          </div>
        </div>
        <div className="flex-center" style={{ gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700 }}>
            <Timer size={20} color="var(--primary)" />
            <span>{formatTime(timer)}</span>
          </div>
          <div className="text-gradient" style={{ fontWeight: 800, fontSize: '1.1rem' }}>
            {points} XP
          </div>
        </div>
      </header>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr', maxWidth: '1000px', margin: '0 auto', width: '100%', gap: '2.5rem' }}>
        <div className="premium-card" style={{ padding: '4rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${((currentIdx + 1) / filteredQuestions.length) * 100}%`, background: 'var(--primary)' }}></div>
          </div>
          
          <h3 style={{ fontSize: '1.8rem', lineHeight: '1.4' }}>{q.description}</h3>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {q.options.map((opt, i) => {
              const isSelected = selectedOpt === i;
              const isCorrect = i === q.correctOptionIndex;
              let statusClass = '';
              if (selectedOpt !== null) {
                if (isCorrect) statusClass = 'border-success bg-success-soft';
                else if (isSelected) statusClass = 'border-error bg-error-soft';
              }

              return (
                <button 
                  key={i}
                  className={`btn btn-secondary ${statusClass}`}
                  onClick={() => handleOption(i)}
                  style={{ 
                    justifyContent: 'flex-start', 
                    padding: '1.5rem 2rem', 
                    fontSize: '1.1rem',
                    textAlign: 'left',
                    background: isSelected ? 'var(--primary-soft)' : 'var(--bg-surface)',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    pointerEvents: selectedOpt !== null ? 'none' : 'auto'
                  }}
                >
                  <span style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: isSelected ? 'var(--primary)' : 'var(--bg-surface-soft)',
                    color: isSelected ? '#fff' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '1rem',
                    fontSize: '0.9rem',
                    fontWeight: 800
                  }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="animate-slide-up" style={{ padding: '2rem', background: 'var(--bg-surface-soft)', borderRadius: 'var(--radius-lg)', borderLeft: '6px solid var(--primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <Brain size={24} color="var(--primary)" />
                <h4 style={{ fontSize: '1.2rem' }}>Strategic Explanation</h4>
              </div>
              <p style={{ lineHeight: '1.7', fontSize: '1.05rem', color: 'var(--text-main)' }}>{q.explanation}</p>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleNext} 
              disabled={selectedOpt === null}
              style={{ minWidth: '200px', padding: '1.25rem' }}
            >
              {currentIdx + 1 === filteredQuestions.length ? 'Finalize Assessment' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

