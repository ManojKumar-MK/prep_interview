import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { mockQuants, mockDsa } from '../data/mockData';

const getLocal = (key, base) => {
  try { return JSON.parse(localStorage.getItem(key)) || base; } 
  catch { return base; }
};
const saveLocal = (key, arr) => {
  try { localStorage.setItem(key, JSON.stringify(arr)); } 
  catch (e) { console.warn('Offline Storage Quota Exceeded. Safely retaining data in-memory only.'); }
};

let localQuants = getLocal('prep_quants', [...mockQuants]);
let localDsa = getLocal('prep_dsa', [...mockDsa]);
let localConsole = getLocal('prep_console', []);

export const persistLocalData = () => {
    saveLocal('prep_quants', localQuants);
    saveLocal('prep_dsa', localDsa);
    saveLocal('prep_console', localConsole);
};

export const getQuestions = async (type) => {
  try {
    if (!db) throw new Error("Firebase DB not initialized.");
    const colName = type === 'quants' ? 'quants_aptitude' : type === 'dsa' ? 'dsa_questions' : 'console_questions';
    const snapshot = await getDocs(collection(db, colName));
    if (snapshot.empty) throw new Error("Empty DB collection");
    
    return snapshot.docs.map(document => ({ id: document.id, ...document.data() }));
  } catch (err) {
    if (err.message !== "Firebase DB not initialized." && err.message !== "Empty DB collection") {
      console.error("Firebase Read Error:", err);
    }
    if (type === 'quants') return [...localQuants];
    if (type === 'dsa') return [...localDsa];
    return [...localConsole];
  }
};

export const addQuestion = async (type, data) => {
  try {
    if (!db) throw new Error("Firebase DB not initialized.");
    const colName = type === 'quants' ? 'quants_aptitude' : type === 'dsa' ? 'dsa_questions' : 'console_questions';
    const docRef = await addDoc(collection(db, colName), { ...data, createdAt: new Date() });
    return docRef.id;
  } catch (err) {
    if (err.message !== "Firebase DB not initialized.") {
      console.error("Firebase Write Error:", err);
    }
    const id = Math.random().toString(36).substr(2, 9);
    const newItem = { id, ...data };
    if (type === 'quants') localQuants.push(newItem);
    if (type === 'dsa') localDsa.push(newItem);
    if (type === 'console') localConsole.push(newItem);
    
    // We don't save to localStorage inside the loop to avoid QuotaExceeded crashes
    // The UI should call persistLocalData() after finishing a batch.
    return id;
  }
};

export const deleteQuestion = async (type, id) => {
  try {
    if (!db) throw new Error("Firebase DB not initialized.");
    const colName = type === 'quants' ? 'quants_aptitude' : type === 'dsa' ? 'dsa_questions' : 'console_questions';
    await deleteDoc(doc(db, colName, id));
  } catch (err) {
    if (err.message !== "Firebase DB not initialized.") {
      console.error("Firebase Delete Error:", err);
    }
    if (type === 'quants') localQuants = localQuants.filter(q => q.id !== id);
    if (type === 'dsa') localDsa = localDsa.filter(q => q.id !== id);
    if (type === 'console') localConsole = localConsole.filter(q => q.id !== id);
    persistLocalData();
  }
};

export const updateQuestion = async (type, id, data) => {
  try {
    if (!db) throw new Error("Firebase DB not initialized.");
    const colName = type === 'quants' ? 'quants_aptitude' : type === 'dsa' ? 'dsa_questions' : 'console_questions';
    await setDoc(doc(db, colName, id), data, { merge: true });
  } catch (err) {
    if (err.message !== "Firebase DB not initialized.") {
      console.error("Firebase Update Error:", err);
    }
    if (type === 'quants') {
      const idx = localQuants.findIndex(q => q.id === id);
      if (idx !== -1) localQuants[idx] = { ...localQuants[idx], ...data };
    } else if (type === 'dsa') {
      const idx = localDsa.findIndex(q => q.id === id);
      if (idx !== -1) localDsa[idx] = { ...localDsa[idx], ...data };
    } else if (type === 'console') {
      const idx = localConsole.findIndex(q => q.id === id);
      if (idx !== -1) localConsole[idx] = { ...localConsole[idx], ...data };
    }
    persistLocalData();
  }
};

