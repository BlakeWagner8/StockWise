
import { useState } from "react";
import Header from "./components/layout/Header";
import Home from "./pages/Home";
import AnalyzeStock from "./pages/AnalyzeStock";
import type { Page } from "./types/navigation";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState<Page>("Home");
  const [selectedTicker, setSelectedTicker] = useState("");

  function handleAnalyzeTicker(ticker: string) {
    setSelectedTicker(ticker);
    setActivePage("Analyze");
  }

  function navigate(page: Page) {
    setActivePage(page);
  }

  return (
    <div className="app">
      <Header
        activePage={activePage}
        onNavigate={navigate}
      />

      {activePage === "Home" ? (
        <Home onAnalyzeTicker={handleAnalyzeTicker} />
      ) : activePage === "Analyze" ? (
        <AnalyzeStock />
      ) : (
        <main className="placeholder-page">
          <div className="eyebrow">STOCKWISE</div>
          <h1>{activePage}</h1>
          <p>
            This section is part of the StockWise roadmap.
            We'll build it next.
          </p>
          <button
            className="primary-button"
            onClick={() => navigate("Home")}
          >
            Return home
          </button>
        </main>
      )}
    </div>
  );
}

export default App;
