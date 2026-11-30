
import { useState } from 'react';
import {
  ShieldCheck, LayoutDashboard, ScanSearch, Link,
  History, Settings, Bell, Search, AlertTriangle,
  CheckCircle, Activity, ArrowRight, LockKeyhole
} from 'lucide-react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(false);
  const [scanning, setScanning] = useState(false);

  const analyzeMessage = () => {
    if (!message.trim()) return;

    setScanning(true);
    setResult(false);

    setTimeout(() => {
      setScanning(false);
      setResult(true);
    }, 1200);
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <ShieldCheck size={30} color="#42d6a1" />
          <h2>Scam<span>Shield</span></h2>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <a className="active"><LayoutDashboard /> Overview</a>
          <a><ScanSearch /> Message Scanner</a>
          <a><Link /> URL Scanner</a>
          <a><History /> Scan History</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="protection">
            <ShieldCheck color="#42d6a1" />
            <div>
              <strong>Protection Active</strong>
              <small>Your dashboard is ready</small>
            </div>
          </div>
          <a><Settings /> Settings</a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">

        <header className="topbar">
          <div>
            Workspace <span>/</span> Overview
          </div>

          <div className="top-right">
            <span className="status">● All systems operational</span>
            <Search />
            <Bell />
            <div className="avatar">AS</div>
          </div>
        </header>

        <section className="content">

          <div className="welcome">
            <p className="eyebrow">PERSONAL CYBERSECURITY</p>
            <h1>Stay one step ahead.</h1>
            <p>Check before you click. Stay protected from digital scams.</p>
          </div>

          {/* SCANNER */}
          <section className="hero">

            <div className="hero-info">
              <span className="tag">✦ QUICK SCAN</span>
              <h2>Not sure it's safe?<br />
                <span>Let's find out.</span>
              </h2>
              <p>
                Submit a suspicious SMS, WhatsApp message
                or URL. We'll help you identify potential threats.
              </p>
              <div className="trust">
                <span><LockKeyhole size={15}/> Private analysis</span>
                <span><Activity size={15}/> Fast detection</span>
              </div>
            </div>

            <div className="scanner">
              <div className="scanner-tabs">
                <button className="selected">Message</button>
                <button onClick={() => setMessage('https://')}>
                  URL / Link
                </button>
              </div>

              <label>PASTE SUSPICIOUS CONTENT</label>

              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setResult(false);
                }}
                placeholder="Paste your suspicious SMS, WhatsApp message or URL here..."
              />

              <div className="scan-footer">
                <small><LockKeyhole size={13}/> Your submission is private</small>

                <button
                  className="scan-btn"
                  onClick={analyzeMessage}
                  disabled={!message.trim() || scanning}
                >
                  {scanning ? 'Analyzing...' : 'Analyze now'}
                  <ArrowRight size={16}/>
                </button>
              </div>

              <p className="sample">
                Try an example:
                <button onClick={() => {
                  setMessage(
                    'Your SBI account will be blocked today. Complete your KYC immediately using this suspicious link.'
                  );
                  setResult(false);
                }}>
                  Fake KYC message
                </button>
              </p>
            </div>
          </section>

          {/* SCAN RESULT */}
          {result && (
            <div className="result">
              <AlertTriangle color="#ff7373" size={25}/>
              <div>
                <h3>Potential scam detected</h3>
                <p>
                  This is a demonstration result. Real threat detection
                  will be connected through our Python backend.
                </p>
              </div>
            </div>
          )}

          {/* STATISTICS */}
          <div className="stats">
            <div className="stat-card">
              <ScanSearch />
              <p>Items checked</p>
              <h2>1,284</h2>
              <small>Scans performed</small>
            </div>

            <div className="stat-card">
              <AlertTriangle color="#ff7777"/>
              <p>Threats detected</p>
              <h2>186</h2>
              <small>Potential threats flagged</small>
            </div>

            <div className="stat-card">
              <CheckCircle color="#42d6a1"/>
              <p>Links investigated</p>
              <h2>342</h2>
              <small>URLs analyzed</small>
            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="bottom-grid">

            <div className="panel">
              <h3>Recent activity</h3>
              <p>Latest security scans</p>

              <div className="activity">
                <span>Fake SBI KYC message</span>
                <b className="danger">High Risk</b>
              </div>

              <div className="activity">
                <span>Parcel delivery link</span>
                <b className="warning">Suspicious</b>
              </div>

              <div className="activity">
                <span>Electricity bill reminder</span>
                <b className="safe">Safe</b>
              </div>
            </div>

            <div className="panel sandbox">
              <GlobeIcon />
              <h3>Cloud Link Sandbox</h3>
              <p>
                Investigate suspicious websites in an isolated
                browser environment without exposing your device.
              </p>
              <button>Explore sandbox <ArrowRight size={15}/></button>
            </div>

          </div>

          <footer>
            ScamShield © 2026 · Your digital safety layer
          </footer>

        </section>
      </main>
    </div>
  );
}

function GlobeIcon() {
  return <ShieldCheck size={30} color="#42d6a1"/>;
}

export default App;
