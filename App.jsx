
import './App.css'

function App() {
  return (
    <div>
      <header>
        <div className="topbar">
          <button className="menu-button">☰</button>
          <div className="github-mark">●</div>
          <strong>Dashboard</strong>
          <input className="search" type="text" placeholder="Search or jump to..." />
          <button className="topbar-button">＋</button>
          <button className="topbar-button">Issues</button>
          <button className="topbar-button">Pull requests</button>
          <div className="avatar">U</div>
        </div>
      </header>

      <div className="dashboard">
        <aside>
          <h2>Top repositories</h2>
              <ul>
              <li>my-first-project</li>
              <li>react-practice</li>
              <li>portfolio</li>
              </ul>
        </aside>
        <main>
          <>
          <h1>Home</h1>
          <section className="copilot-box">
            <input
              type="text"
              placeholder="Ask anything or type @ to add context"
            />

            <div className="copilot-controls">
                <button>▢ Ask ▾</button>
                <button>▣ All repositories ▾</button>
                <button>＋</button>
                <button>⑂ Auto ▾</button>
                <button>Optimized for: Balance </button>
                <button aria-label="Settings">◉</button>
                <button aria-label="Send">➤</button>
            </div>
          </section>

          <div className="suggestion-buttons">
            <button> Debug</button>
            <button> Agent</button>
            <button> Create issue</button>
            <button> Write code ▾</button>
            <button> Git ▾</button>
          </div>
          <section className="feed">
            <div className="feed-heading">
              <h2>Feed</h2>
              <button>Filter</button>
            </div>

            <article className="repository-card">
              <p>Trending repository</p>
              <h3>Niko1221/Strata</h3>
              <p>Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware.</p>
              <p>C++ · ★ 54.4k</p>
            </article>

            <article className="repository-card">
              <p>Trending repository</p>
              <h3>bitcoin/bitcoin</h3>
              <p>Bitcoin Core integration/staging tree</p>
              <p>C++ · ★ 91.8k</p>
            </article>
          </section>
          </>
        </main>
      </div>
    </div>
  );
}

export default App
