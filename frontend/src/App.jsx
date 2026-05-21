import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter some text before checking.");
      setResult(null);
      return;
    }

    if (wordCount < 10) {
      setError("Please enter at least 10 words for better analysis.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post("http://127.0.0.1:8000/detect", {
        text: text,
      });

      setResult(response.data);

      if (showHistory) {
        fetchHistory();
      }
    } catch (err) {
      setError("Backend connection failed. Please make sure FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    setHistoryLoading(true);
    setError("");

    try {
      const response = await axios.get("http://127.0.0.1:8000/history");
      setHistory(response.data.slice(0, 6));
      setShowHistory(true);
    } catch (err) {
      setError("Unable to load history. Please make sure backend is running.");
    } finally {
      setHistoryLoading(false);
    }
  };

  const clearHistory = async () => {
    const confirmClear = window.confirm(
      "Are you sure you want to clear all detection history?"
    );

    if (!confirmClear) {
      return;
    }

    try {
      await axios.delete("http://127.0.0.1:8000/history/clear");
      setHistory([]);
      setShowHistory(true);
      setError("");
    } catch (err) {
      setError("Unable to clear history. Please make sure backend is running.");
    }
  };

  const handleClear = () => {
    setText("");
    setResult(null);
    setError("");
  };

  const handleUseAgain = (savedText) => {
    setText(savedText);
    setResult(null);
    setError("");
    window.location.href = "#analyzer";
  };

  const getResultClass = () => {
    if (!result) return "";

    if (result.ai_probability < 40) {
      return "human";
    }

    if (result.ai_probability < 65) {
      return "possible";
    }

    return "ai";
  };

  const getResultNote = () => {
    if (!result) return "";

    if (result.ai_probability < 40) {
      return "The content looks mostly natural and human-written.";
    }

    if (result.ai_probability < 65) {
      return "The content has some polished or structured patterns.";
    }

    return "The content has strong AI-style writing patterns.";
  };

  const highlightSuspiciousSentences = () => {
    if (!result || !result.suspicious_sentences?.length) {
      return text;
    }

    let highlightedText = text;

    result.suspicious_sentences.forEach((sentence) => {
      highlightedText = highlightedText.replace(
        sentence,
        `<mark>${sentence}</mark>`
      );
    });

    return highlightedText;
  };

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "Recently";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Recently";
    }

    return date.toLocaleString();
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">AI</div>

          <div>
            <h3>AI Text Detection</h3>
            <span>Writing Pattern Analyzer</span>
          </div>
        </div>

        <a href="#analyzer" className="nav-btn">
          Start Checking
        </a>
      </nav>

      <header className="hero">
        <div className="hero-left">
          <p className="eyebrow">AI Probability Based Detection System</p>

          <h1>Detect AI-style writing with a clean text analyzer.</h1>

          <p className="hero-description">
            Paste your content and get an estimated AI probability score,
            suspicious sentence highlights and a simple explanation of the
            result.
          </p>

          <div className="hero-actions">
            <a href="#analyzer" className="primary-link">
              Analyze Text
            </a>

            <a href="#how-it-works" className="secondary-link">
              How It Works
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="preview-card">
            <div className="preview-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="preview-content">
              <p className="small-label">Live Output Preview</p>

              <h2>Possibly AI-Written</h2>

              <div className="mini-score">
                <div>
                  <strong>62%</strong>
                  <p>AI Probability</p>
                </div>
              </div>

              <div className="mini-line long"></div>
              <div className="mini-line medium"></div>
              <div className="mini-line short"></div>
            </div>
          </div>
        </div>
      </header>

      <section className="stats-section">
        <div className="stat-card">
          <h3>01</h3>
          <p>Paste Text</p>
        </div>

        <div className="stat-card">
          <h3>02</h3>
          <p>Analyze Pattern</p>
        </div>

        <div className="stat-card">
          <h3>03</h3>
          <p>View Result</p>
        </div>
      </section>

      <section className="info-section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow dark">How It Works</p>
          <h2>Simple flow for checking writing patterns</h2>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Text Input</h3>
            <p>
              The user enters content directly into the textarea. No file upload
              or login is required.
            </p>
          </div>

          <div className="info-card">
            <h3>Pattern Analysis</h3>
            <p>
              The backend checks sentence length, formal phrases, repetition,
              structure and human-style signals.
            </p>
          </div>

          <div className="info-card">
            <h3>Readable Output</h3>
            <p>
              The system displays a probability score, result label, highlighted
              sentences and a simple explanation.
            </p>
          </div>
        </div>
      </section>

      <main className="main-container" id="analyzer">
        <section className="input-card">
          <div className="section-title">
            <p className="eyebrow dark">Analyzer</p>

            <h2>Enter Text for Analysis</h2>

            <p>
              Paste or type your content below. The system will estimate whether
              the text looks human-written or AI-generated.
            </p>
          </div>

          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Paste your text here..."
          />

          <div className="input-meta">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
          </div>

          <div className="actions">
            <button onClick={handleAnalyze} disabled={loading}>
              {loading ? "Analyzing..." : "Check Text"}
            </button>

            <button className="secondary-btn" onClick={handleClear}>
              Clear
            </button>

            <button
              className="secondary-btn"
              onClick={fetchHistory}
              disabled={historyLoading}
            >
              {historyLoading ? "Loading History..." : "View History"}
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}
        </section>

        {result && (
          <section className={`result-card ${getResultClass()}`}>
            <div className="result-header">
              <div>
                <p className="result-label">Result</p>

                <h2>{result.result_label}</h2>

                <p className="result-note">{getResultNote()}</p>
              </div>

              <div className="score-box">
                <span>{result.ai_probability}%</span>
                <p>AI Probability</p>
              </div>
            </div>

            <div className="progress-wrapper">
              <div
                className="progress-bar"
                style={{ width: `${result.ai_probability}%` }}
              ></div>
            </div>

            <div className="result-grid">
              <div className="explanation-box">
                <h3>Simple Explanation</h3>
                <p>{result.explanation}</p>
              </div>

              <div className="explanation-box">
                <h3>Detection Note</h3>
                <p>
                  This system gives a probability-based result. It should be
                  treated as writing-pattern analysis, not as final proof.
                </p>
              </div>
            </div>

            <div className="highlight-box">
              <h3>Text Highlight View</h3>

              {result.suspicious_sentences.length > 0 ? (
                <p
                  dangerouslySetInnerHTML={{
                    __html: highlightSuspiciousSentences(),
                  }}
                ></p>
              ) : (
                <p>
                  No strongly suspicious sentence found. The text does not show
                  heavy AI-style patterns.
                </p>
              )}
            </div>
          </section>
        )}

        {showHistory && (
          <section className="history-card">
            <div className="history-header">
              <div>
                <p className="eyebrow dark">SQLite Records</p>
                <h2>Recent Detection History</h2>
              </div>

              <div className="history-actions">
                <button
                  className="secondary-btn"
                  onClick={fetchHistory}
                  disabled={historyLoading}
                >
                  {historyLoading ? "Refreshing..." : "Refresh"}
                </button>

                <button className="danger-btn" onClick={clearHistory}>
                  Clear History
                </button>
              </div>
            </div>

            {history.length === 0 ? (
              <p className="empty-history">No detection history found yet.</p>
            ) : (
              <div className="history-list">
                {history.map((item) => (
                  <div className="history-item" key={item.id}>
                    <div className="history-top">
                      <div>
                        <h3>{item.result_label}</h3>
                        <p>{formatDate(item.created_at)}</p>
                      </div>

                      <span>{item.ai_probability}%</span>
                    </div>

                    <p className="history-text">
                      {item.input_text.length > 180
                        ? `${item.input_text.slice(0, 180)}...`
                        : item.input_text}
                    </p>

                    <button
                      className="small-btn"
                      onClick={() => handleUseAgain(item.input_text)}
                    >
                      Use This Text Again
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <footer>
        <p>© 2026 AI Text Detection System. Built for academic project use.</p>
      </footer>
    </div>
  );
}

export default App;