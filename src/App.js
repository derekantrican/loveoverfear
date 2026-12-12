import React, { useState, useEffect } from 'react';
import './App.css';
import Philosophy from './Philosophy';

const words = [
  'Muslim',
  'gay',
  'Black',
  'immigrant',
  'disabled',
  'trans',
  'Jewish',
  'unhoused',
  'Asian',
  'Indigenous',
  'Latino',
  'refugee',
];

const VISIBLE_MS = 1400;
const TRANSITION_MS = 400;

function normalizePath(path) {
  return path.replace(/\/+$/, '') || '/';
}

function usePath() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    if (normalizePath(to) === path) return;
    window.history.pushState(null, '', to);
    setPath(normalizePath(to));
    window.scrollTo(0, 0);
  };

  return [path, navigate];
}

function Link({ to, navigate, className, children }) {
  const onClick = (e) => {
    // Let the browser handle modified clicks (new tab, etc.)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

function Header({ path, navigate }) {
  return (
    <header className="site-header">
      <Link to="/" navigate={navigate} className="brand">
        <span className="brand-name">LoveOverFear</span>
        <span className="brand-sub">coalition</span>
      </Link>
      <nav className="site-nav">
        <Link
          to="/philosophy"
          navigate={navigate}
          className={`nav-link ${path === '/philosophy' ? 'active' : ''}`}
        >
          The philosophy
        </Link>
      </nav>
    </header>
  );
}

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState('visible'); // 'visible' | 'exiting' | 'entering'

  useEffect(() => {
    let timer;

    // Chain timeouts so every word (including the first) is shown for the same
    // amount of time before it starts sliding out.
    const cycle = () => {
      timer = setTimeout(() => {
        // Start exit animation
        setAnimState('exiting');

        // After exit completes, swap word and enter
        timer = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % words.length);
          setAnimState('entering');

          // After enter completes, settle and schedule the next cycle
          timer = setTimeout(() => {
            setAnimState('visible');
            cycle();
          }, TRANSITION_MS);
        }, TRANSITION_MS);
      }, VISIBLE_MS);
    };

    cycle();
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="hero">
      <h1 className="headline">
        &ldquo;Love your
        <span className="word-container">
          <span className={`cycling-word ${animState}`}>
            {words[currentIndex]}
          </span>
        </span>
        neighbor.&rdquo;
      </h1>
      <p className="attribution">-Jesus (Luke 10:25-37)</p>
    </main>
  );
}

function App() {
  const [path, navigate] = usePath();
  const isPhilosophy = path === '/philosophy';

  useEffect(() => {
    document.title = isPhilosophy ? 'The philosophy — Love Over Fear' : 'Love Over Fear';
  }, [isPhilosophy]);

  return (
    <div className={`page ${isPhilosophy ? 'page-scroll' : ''}`}>
      <Header path={path} navigate={navigate} />
      {isPhilosophy ? <Philosophy /> : <Home />}
    </div>
  );
}

export default App;
