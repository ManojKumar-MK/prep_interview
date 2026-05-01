import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { 
  Code, 
  Terminal, 
  MessageSquare, 
  Calculator, 
  User, 
  Sun, 
  Moon, 
  Trophy,
  TrendingUp,
  Award,
  ChevronRight,
  Zap,
  ShieldCheck,
  Globe,
  Briefcase,
  Star,
  Flame
} from 'lucide-react';
import Lottie from 'lottie-react';
import brainAnimation from './assets/animations/brain.json';

import './App.css';
import QuantsModule from './pages/QuantsModule';
import DsaModule from './pages/DsaModule';
import ConsoleModule from './pages/ConsoleModule';
import ManagerialModule from './pages/ManagerialModule';
import AdminDashboard from './pages/AdminDashboard';

// --- GAMIFIED DASHBOARD COMPONENTS ---
const Dashboard = () => {
  const [xp] = useState(1250);

  return (
    <div className="animate-slide-up" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
      {/* SaaS Style Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '3rem', marginBottom: '4rem' }}>
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '180px', height: '180px', flexShrink: 0 }}>
             <Lottie animationData={brainAnimation} loop={true} />
          </div>
          <div>
            <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: '1.1' }}>
              Elevate Your <br/> Engineering Career.
            </h1>
            <p style={{ fontSize: '1.2rem', maxWidth: '500px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              PrepPro is the elite assessment readiness platform for senior engineers targeting roles at world-class technology organizations.
            </p>
          </div>
        </div>
        
        <div className="glass-panel" style={{ padding: '2rem 3rem', display: 'flex', alignItems: 'center', gap: '3rem' }}>
          <div style={{ textAlign: 'center' }}>
             <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>RECRUITER STATUS</div>
             <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <ShieldCheck size={20} /> TOP CANDIDATE
             </div>
          </div>
          <div style={{ width: '1px', height: '60px', background: 'var(--border-subtle)' }}></div>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>PLATFORM CREDITS</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>{xp.toLocaleString()} <span style={{ fontSize: '1rem', color: 'var(--primary)' }}>PRV</span></div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid-auto" style={{ gap: '2.5rem' }}>
        
        {/* Modules Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
             <Briefcase size={22} color="var(--primary)" /> Mastery Modules
           </h2>
           <div style={{ display: 'grid', gap: '1rem' }}>
              <CompactModuleCard title="Arithmetic Aptitude" icon={<Calculator size={22} />} color="var(--primary)" to="/quants" stats="Advanced Quantitative Sets" />
              <CompactModuleCard title="Systems & Architecture" icon={<Code size={22} />} color="var(--accent)" to="/dsa" stats="Core DSA Performance" />
              <CompactModuleCard title="Technical Console" icon={<Terminal size={22} />} color="var(--text-main)" to="/console" stats="Live Coding Environment" />
              <CompactModuleCard title="Executive Presence" icon={<MessageSquare size={22} />} color="#db2777" to="/managerial" stats="STAR Behavioral Framework" />
           </div>
        </div>

        {/* Analytics Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
             <TrendingUp size={22} color="var(--primary)" /> Readiness Analytics
           </h2>
           <div className="premium-card" style={{ flex: 1, padding: '2rem' }}>
              <MasteryBar label="Quantitative Reason" percent={82} color="var(--primary)" />
              <MasteryBar label="Algorithmic Depth" percent={65} color="var(--accent)" />
              <MasteryBar label="Production Readiness" percent={40} color="var(--text-main)" />
              
              <div style={{ marginTop: '2.5rem', padding: '1.25rem', background: 'var(--bg-surface-soft)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                    <Globe size={20} />
                 </div>
                 <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>Global Benchmark</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Percentile: 98.4 (Tier 1 Organization Ready)</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Leaderboard Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
             <Trophy size={22} color="#f59e0b" /> Excellence Board
           </h2>
           <div className="premium-card" style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '0.75rem', padding: '1rem 0 2rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <PodiumItem rank={2} name="Maya S." xp="3.2k" height="70px" color="#94a3b8" />
                <PodiumItem rank={1} name="Alex Chen" xp="4.5k" height="100px" color="#f59e0b" crown />
                <PodiumItem rank={3} name="Rohan D." xp="2.8k" height="60px" color="#b45309" />
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                 <RankRow rank={4} name="Jessica White" xp="2.1k" />
                 <RankRow rank={5} name="Dev Patel" xp="1.9k" />
                 <RankRow rank={98} name="YOU" xp="1.2k" isUser />
              </div>
           </div>
        </div>
      </div>

      {/* Badges Section */}
      <div style={{ marginTop: '4rem' }}>
         <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
           <Award size={22} color="var(--primary)" /> Verified Achievements
         </h2>
         <div className="grid-auto">
            <AchievementBadge label="Fastidious" desc="Completed 5 assessments in 24 hours" icon={<Zap size={22} />} active />
            <AchievementBadge label="Consistent" desc="30-day practice streak maintained" icon={<Flame size={22} />} active />
            <AchievementBadge label="Architect" desc="System Design module completed" icon={<Briefcase size={22} />} />
            <AchievementBadge label="Mentor" desc="Contributed 10 high-quality solutions" icon={<Star size={22} />} />
         </div>
      </div>
    </div>
  );
};

const CompactModuleCard = ({ title, icon, color, to, stats }) => (
  <Link to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
    <div className="premium-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
      <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${color}15`, color: color }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{title}</h4>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stats}</div>
      </div>
      <ChevronRight size={18} color="var(--text-muted)" />
    </div>
  </Link>
);

const MasteryBar = ({ label, percent, color }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 700 }}>
      <span>{label}</span>
      <span style={{ color }}>{percent}%</span>
    </div>
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${percent}%`, background: color }}></div>
    </div>
  </div>
);

const PodiumItem = ({ rank, name, xp, height, color, crown }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
    <div style={{ position: 'relative' }}>
      {crown && <Star size={16} fill="#f59e0b" color="#f59e0b" style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)' }} />}
      <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-main)', border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
         <User size={24} color="var(--text-muted)" />
      </div>
      <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', width: '20px', height: '20px', borderRadius: '50%', background: color, color: '#fff', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
        {rank}
      </div>
    </div>
    <div style={{ width: '60px', height: height, background: `linear-gradient(to top, ${color}33, transparent)`, borderRadius: '12px 12px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '0.5rem' }}>
       <span style={{ fontSize: '0.75rem', fontWeight: 800 }}>{xp}</span>
    </div>
    <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{name}</span>
  </div>
);

const RankRow = ({ rank, name, xp, isUser }) => (
  <div className="flex-center" style={{ 
    padding: '0.75rem 1.25rem', 
    borderRadius: 'var(--radius-lg)', 
    background: isUser ? 'var(--primary-soft)' : 'var(--bg-surface-soft)',
    border: isUser ? '1px solid var(--primary)' : '1px solid transparent',
    justifyContent: 'space-between',
    width: '100%'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <span style={{ width: '24px', fontSize: '0.9rem', fontWeight: 800, color: isUser ? 'var(--primary)' : 'var(--text-muted)' }}>{rank}</span>
      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{name}</span>
    </div>
    <span style={{ fontSize: '0.9rem', fontWeight: 800 }}>{xp}</span>
  </div>
);

const AchievementBadge = ({ label, desc, icon, active }) => (
  <div className="premium-card flex-center" style={{ 
    flexDirection: 'column', 
    textAlign: 'center', 
    gap: '1rem',
    opacity: active ? 1 : 0.5,
    background: active ? 'var(--bg-surface)' : 'var(--bg-main)'
  }}>
    <div className="flex-center" style={{ 
      width: '56px', 
      height: '56px', 
      borderRadius: '50%', 
      background: active ? 'var(--primary)' : 'var(--bg-surface-soft)', 
      color: active ? '#fff' : 'var(--text-muted)',
      boxShadow: active ? '0 8px 16px var(--primary-glow)' : 'none'
    }}>
      {icon}
    </div>
    <div>
      <h5 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{label}</h5>
      <p style={{ fontSize: '0.75rem' }}>{desc}</p>
    </div>
  </div>
);

const LoginScreen = ({ setRole }) => (
  <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem' }}>
    <div className="glass-panel" style={{ maxWidth: '480px', width: '100%', padding: '4rem 3rem', textAlign: 'center' }}>
      <div className="flex-center" style={{ width: '80px', height: '80px', margin: '0 auto 3rem', background: 'var(--primary-soft)', borderRadius: '22px', color: 'var(--primary)' }}>
         <ShieldCheck size={44} />
      </div>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Institutional Login</h1>
      <p style={{ marginBottom: '3.5rem' }}>Elite assessment readiness platform for <br/> world-class engineering talent.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button className="btn btn-primary" onClick={() => setRole('user')} style={{ padding: '1.25rem', fontSize: '1.1rem' }}>
          Professional Assessment
        </button>
        <button className="btn btn-secondary" onClick={() => setRole('admin')} style={{ padding: '1.25rem', fontSize: '1.1rem' }}>
          Instructor Portal
        </button>
      </div>
    </div>
  </div>
);

function AppContent() {
  const [role, setRole] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const handleLogin = (newRole) => {
    setRole(newRole);
    if (newRole === 'admin') {
      navigate('/admin');
    }
  };

  if (!role) {
    return <LoginScreen setRole={handleLogin} />;
  }

  return (
    <div className="app-container">
      <header className="nav-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
           <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="flex-center" style={{ background: 'var(--primary)', width: '40px', height: '40px', borderRadius: '10px' }}>
                <Terminal size={22} color="#fff" />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.04em' }}>PrepPro</span>
           </Link>
           
           <nav style={{ display: 'flex', gap: '0.5rem' }}>
              <NavLink to="/quants" label="Quants" />
              <NavLink to="/dsa" label="DSA Mastery" />
              <NavLink to="/console" label="Console" />
              <NavLink to="/managerial" label="Behavioral" />
              {role === 'admin' && <NavLink to="/admin" label="Instructor" />}
           </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className="flex-center"
            style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }}></div>
          <button className="btn btn-secondary" onClick={() => { setRole(null); navigate('/'); }} style={{ padding: '0.5rem 1rem' }}>
            Logout
          </button>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quants" element={<QuantsModule />} />
          <Route path="/dsa" element={<DsaModule />} />
          <Route path="/console" element={<ConsoleModule />} />
          <Route path="/managerial" element={<ManagerialModule />} />
          <Route path="/admin" element={role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

const NavLink = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`nav-link ${isActive ? 'active' : ''}`}>
      {label}
    </Link>
  );
};

export default App;

