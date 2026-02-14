import { useState } from "react";
import CountrySelector from "./components/CountrySelector";
import CountryDetail from "./components/CountryDetail";
import countries from "./data/countries";
import "./App.css";

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const country = countries.find((c) => c.id === selectedCountry);

  const backgroundStyle = country
    ? {
        background: country.flagColors.gradient,
      }
    : {};

  return (
    <div className="app" style={backgroundStyle}>
      <div className="app-overlay" style={country ? { backgroundColor: country.flagColors.overlay } : {}}>
        <header className="app-header">
          <div className="header-content">
            <h1 onClick={() => setSelectedCountry(null)} className="app-title">
              Citizenship Pathways
            </h1>
            <p className="app-subtitle">Your guide to moving from the United States and obtaining citizenship abroad</p>
          </div>
        </header>

        <main className="app-main">
          {!selectedCountry ? (
            <CountrySelector countries={countries} onSelect={setSelectedCountry} />
          ) : (
            <CountryDetail country={country} onBack={() => setSelectedCountry(null)} />
          )}
        </main>

        <footer className="app-footer">
          <p>
            This tool is for informational purposes only. Immigration laws change frequently. Always consult with a
            qualified immigration attorney before making decisions.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
