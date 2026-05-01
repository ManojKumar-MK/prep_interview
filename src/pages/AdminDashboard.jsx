import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Trash2, Eye, Edit, Save, X } from 'lucide-react';
import { addQuestion, getQuestions, deleteQuestion, persistLocalData, updateQuestion } from '../db/dbService';
import Papa from 'papaparse';

export default function AdminDashboard() {
  const [moduleType, setModuleType] = useState('quants');
  const [inputMode, setInputMode] = useState('file'); 
  const [pastedContent, setPastedContent] = useState('');
  const [msg, setMsg] = useState('');
  const [allQuestions, setAllQuestions] = useState([]);
  const [expandedCats, setExpandedCats] = useState({});
  const [detailedQ, setDetailedQ] = useState(null);
  const [editingQ, setEditingQ] = useState(null); // The object being edited
  
  const toggleCat = (catName) => {
    setExpandedCats(prev => ({ ...prev, [catName]: !prev[catName] }));
  };

  const fetchAll = () => {
    getQuestions(moduleType).then(setAllQuestions);
  };
  
  useEffect(() => {
    fetchAll();
  }, [moduleType]);

  const processQuantsCSV = (csvString) => {
    Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          let addCount = 0;
          for (const row of results.data) {
            const options = [row.opt1, row.opt2, row.opt3, row.opt4].filter(Boolean);
            if (!row.title || options.length < 2) continue; 
            await addQuestion('quants', {
              title: row.title,
              description: row.description || '',
              options: options,
              correctOptionIndex: parseInt(row.correctOptionIndex) || 0,
              difficulty: row.difficulty || 'Medium',
              category: row.category || 'General',
              explanation: row.explanation || ''
            });
            addCount++;
          }
          setMsg(`Successfully parsed and saved ${addCount} Quants questions.`);
          persistLocalData();
          setPastedContent('');
          fetchAll();
        } catch (err) {
          setMsg('Error saving Quants data: ' + err.message);
        }
      },
      error: (err) => {
        setMsg('Error parsing CSV: ' + err.message);
      }
    });
  };

  const processJsonArray = async (jsonString, type) => {
    try {
      let data = JSON.parse(jsonString);
      
      // Auto-extract arrays from wrapped JSON payload structures
      if (!Array.isArray(data)) {
        if (data.collections && data.collections.quants_aptitude) {
          data = data.collections.quants_aptitude;
        } else if (data.questions && Array.isArray(data.questions)) {
          data = data.questions;
        } else {
           // Fallback: Check if the first property value is an array
           const keys = Object.keys(data);
           if (keys.length > 0 && Array.isArray(data[keys[0]])) {
             data = data[keys[0]];
           }
        }
      }

      if (!Array.isArray(data)) throw new Error("JSON must be an array of objects, or wrapped under a clear array key.");
      let addCount = 0;
      for (const item of data) {
        if (type === 'quants') {
          const options = item.options || [item.opt1, item.opt2, item.opt3, item.opt4].filter(Boolean);
          
          // Filter out questions relying strictly on statements (I only, II only, Both I and II)
          const isStatementOnly = options.some(opt => 
             /^(only\s+I|I\s+only|II\s+only|only\s+II|I\s+and\s+II|Both\s+I|I,\s*II\s*and)/i.test(opt.trim())
          );
          if (isStatementOnly) continue; // Skip to next item

          await addQuestion('quants', {
            title: item.title,
            description: item.description || '',
            options: options,
            correctOptionIndex: parseInt(item.correctOptionIndex) || 0,
            difficulty: item.difficulty || 'Medium',
            category: item.category || 'General',
            explanation: item.explanation || ''
          });
        } else {
          await addQuestion(type, item);
        }
        addCount++;
      }
      setMsg(`Successfully saved ${addCount} ${type.toUpperCase()} questions.`);
      persistLocalData();
      setPastedContent('');
      fetchAll();
    } catch (err) {
      setMsg('Error reading JSON format: ' + err.message);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target.result;
      if (moduleType === 'quants') {
        if (file.name.toLowerCase().endsWith('.json')) {
          processJsonArray(result, 'quants');
        } else {
          processQuantsCSV(result);
        }
      } else {
        processJsonArray(result, moduleType);
      }
    };
    reader.readAsText(file);
  };

  const handlePasteSubmit = () => {
    if (!pastedContent.trim()) return setMsg('Pasted content is empty.');
    if (moduleType === 'quants') {
      if (pastedContent.trim().startsWith('[')) {
        processJsonArray(pastedContent, 'quants');
      } else {
        processQuantsCSV(pastedContent);
      }
    } else {
      processJsonArray(pastedContent, moduleType);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingQ) return;
    await updateQuestion(moduleType, editingQ.id, editingQ);
    setEditingQ(null);
    setMsg('Question updated successfully.');
    fetchAll();
  };

  const handleEditChange = (field, value) => {
    setEditingQ(prev => ({ ...prev, [field]: value }));
  };

  const handleEditOption = (idx, value) => {
    const newOptions = [...editingQ.options];
    newOptions[idx] = value;
    setEditingQ(prev => ({ ...prev, options: newOptions }));
  };

  const destroyQ = async (id) => {
    await deleteQuestion(moduleType, id);
    fetchAll();
  };

  const groupedQuestions = allQuestions.reduce((acc, q) => {
    const cat = q.category || 'Uncategorized';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(q);
    return acc;
  }, {});

  return (
    <div className="main-content animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '900px', margin: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Import Panel */}
        <div className="glass glass-card">
          <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Admin Portal - Import Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Target Module</label>
                <select value={moduleType} onChange={e=>setModuleType(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}>
                  <option value="quants">Quants & Aptitude (CSV or JSON)</option>
                  <option value="dsa">DSA (JSON Only)</option>
                  <option value="console">Console App (JSON Only)</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Input Method</label>
                <select value={inputMode} onChange={e=>setInputMode(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}>
                  <option value="file">Upload File</option>
                  <option value="paste">Paste Raw Content</option>
                </select>
              </div>
            </div>

            {inputMode === 'file' ? (
              <div style={{ padding: '2rem', border: '2px dashed var(--glass-border)', borderRadius: '0.5rem', textAlign: 'center', background: 'var(--bg-surface-hover)' }}>
                <input type="file" accept={moduleType === 'quants' ? '.csv,.json' : '.json'} onChange={handleFileUpload} style={{ color: 'var(--text-main)' }} />
              </div>
            ) : (
              <div>
                <textarea 
                  value={pastedContent} 
                  onChange={e => setPastedContent(e.target.value)} 
                  placeholder={moduleType === 'quants' ? 'Paste your raw CSV rows OR a JSON array here...' : 'Paste your raw JSON array here...'}
                  rows="6"
                  style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', fontFamily: 'monospace' }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                  <button className="btn-primary" onClick={handlePasteSubmit}>Submit Pasted Content</button>
                </div>
              </div>
            )}
            
            {/* Format Suggestion Panel */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-surface-hover)', borderRadius: '0.5rem' }}>
              <h4 style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>Format Reference</h4>
              {moduleType === 'quants' ? (
                <div style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-muted)', background: 'var(--bg-surface)', padding: '1rem', borderRadius: '0.25rem', overflowX: 'auto', whiteSpace: 'nowrap', border: '1px solid var(--glass-border)' }}>
                  title,description,opt1,opt2,opt3,opt4,correctOptionIndex,difficulty,category,explanation<br/>
                  "Logic Q","What is 2+2?",3,4,5,6,1,"Easy","Math","2+2 = 4"
                </div>
              ) : (
                <div style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-muted)', background: 'var(--bg-surface)', padding: '1rem', borderRadius: '0.25rem', overflowX: 'auto', whiteSpace: 'pre-wrap', border: '1px solid var(--glass-border)' }}>
                  [<br/>  {'{'}<br/>    "title": "Two Sum",<br/>    "description": "Find sum...",<br/>    "testCases": [ {'{"input": "2 3", "expectedOutput": "5"}'} ],<br/>    "starterCode": {'{"javascript": "function..."}'} <br/>  {'}'}<br/>]
                </div>
              )}
            </div>
            
            {msg && <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', borderRadius: '0.5rem', borderLeft: '4px solid #10b981' }}>{msg}</div>}
          </div>
        </div>

        {/* Existing Questions Management Panel & Editor */}
        <div className="glass glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>
              {editingQ ? `Editing: ${editingQ.title.substring(0, 30)}...` : `Manage ${moduleType.toUpperCase()} Questions`}
            </h2>
            {editingQ && (
              <button onClick={() => setEditingQ(null)} style={{ background: 'var(--bg-surface-hover)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', padding: '0.4rem 0.8rem', borderRadius: '0.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <X size={16} /> Cancel
              </button>
            )}
          </div>

          {editingQ ? (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' }}>Question Title / Key</label>
                <input 
                  type="text" 
                  value={editingQ.title} 
                  onChange={e => handleEditChange('title', e.target.value)}
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' }}>Description (Markup Supported)</label>
                <textarea 
                  value={editingQ.description} 
                  onChange={e => handleEditChange('description', e.target.value)}
                  rows="4"
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', fontFamily: 'inherit' }}
                />
              </div>

              {editingQ.options && (
                <div style={{ padding: '1rem', background: 'var(--bg-surface-hover)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)' }}>
                  <label style={{ display: 'block', marginBottom: '0.6rem', fontWeight: 'bold' }}>Options & Correct Answer</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {editingQ.options.map((opt, i) => (
                      <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input 
                          type="radio" 
                          name="correctIdx" 
                          checked={editingQ.correctOptionIndex === i}
                          onChange={() => handleEditChange('correctOptionIndex', i)}
                        />
                        <span style={{ minWidth: '20px' }}>{String.fromCharCode(65 + i)}.</span>
                        <input 
                          type="text" 
                          value={opt} 
                          onChange={e => handleEditOption(i, e.target.value)}
                          style={{ flex: 1, padding: '0.5rem', borderRadius: '0.4rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' }}>Category</label>
                  <input 
                    type="text" 
                    value={editingQ.category} 
                    onChange={e => handleEditChange('category', e.target.value)}
                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' }}>Difficulty Level</label>
                  <select 
                    value={editingQ.difficulty} 
                    onChange={e => handleEditChange('difficulty', e.target.value)}
                    style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' }}>Explanation / Solution</label>
                <textarea 
                  value={editingQ.explanation} 
                  onChange={e => handleEditChange('explanation', e.target.value)}
                  rows="3"
                  style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', fontFamily: 'inherit', whiteSpace: 'pre-wrap' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem' }}>
                <button onClick={() => setEditingQ(null)} style={{ background: 'var(--bg-surface-hover)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer' }}>Cancel</button>
                <button className="btn-primary" onClick={handleSaveEdit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 2rem' }}>
                  <Save size={18} /> Update Question Permanently
                </button>
              </div>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {Object.entries(groupedQuestions).length === 0 ? (
                    <div style={{ padding: '1rem', color: 'var(--text-muted)' }}>No questions found. Use the import tools above.</div>
                  ) : (
                    Object.entries(groupedQuestions).map(([cat, questionsList]) => {
                      const isExpanded = expandedCats[cat];
                      return (
                        <div key={cat} style={{ background: 'var(--bg-surface)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)' }}>
                          {/* Category Row */}
                          <div 
                            onClick={() => toggleCat(cat)} 
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', cursor: 'pointer', transition: 'background 0.2s', borderRadius: '0.5rem' }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'var(--bg-surface-hover)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              {isExpanded ? <ChevronDown size={20} color="var(--primary-color)" /> : <ChevronRight size={20} color="var(--text-muted)" />}
                              <strong style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{cat}</strong>
                            </div>
                            <span style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--primary-color)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
                              {questionsList.length} total
                            </span>
                          </div>
  
                          {/* Questions List */}
                          {isExpanded && (
                            <div style={{ padding: '0 1rem 1rem 1rem' }}>
                              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '0.5rem' }}>
                                <thead>
                                  <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Title Preview</th>
                                    <th style={{ padding: '0.75rem 0.5rem', width: '130px', textAlign: 'right' }}>Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {questionsList.map(q => (
                                    <tr key={q.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                      <td 
                                        onClick={() => setEditingQ(q)}
                                        style={{ padding: '0.75rem 0.5rem', opacity: 0.9, cursor: 'pointer', transition: 'color 0.2s' }}
                                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-color)'}
                                        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                                      >
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                          <span style={{ color: 'var(--text-main)' }}>{q.title.length > 80 ? q.title.substring(0, 80) + '...' : q.title}</span>
                                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {q.id}</span>
                                        </div>
                                        {detailedQ === q.id && (
                                          <div style={{ marginTop: '0.75rem', background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', color: 'var(--text-main)' }}>
                                            <strong style={{ display: 'block', marginBottom: '0.5rem' }}>Options:</strong>
                                            {q.options && q.options.map((opt, i) => (
                                              <div key={i} style={{ color: i === q.correctOptionIndex ? 'var(--primary-color)' : 'var(--text-muted)', marginBottom: '0.2rem' }}>
                                                {String.fromCharCode(65 + i)}. {opt} {i === q.correctOptionIndex && '✓'}
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </td>
                                      <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <button onClick={(e) => { e.stopPropagation(); setDetailedQ(detailedQ === q.id ? null : q.id); }} style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '0.35rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }} title="View">
                                          <Eye size={16} />
                                        </button>
                                        <button onClick={(e) => { e.stopPropagation(); setEditingQ(q); }} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.35rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }} title="Edit">
                                          <Edit size={16} />
                                        </button>
                                        <button onClick={(e) => { e.stopPropagation(); destroyQ(q.id); }} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.35rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }} title="Delete">
                                          <Trash2 size={16} />
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
