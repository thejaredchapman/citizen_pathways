import "./CountrySelector.css";

function CountrySelector({ countries, onSelect }) {
  return (
    <div className="country-selector">
      <div className="selector-header">
        <h2>Choose Your Destination</h2>
        <p>Select a country to see the full citizenship pathway, timeline, and relocation checklist.</p>
      </div>
      <div className="country-grid">
        {countries.map((country) => (
          <button
            key={country.id}
            className="country-card"
            onClick={() => onSelect(country.id)}
            style={{
              "--card-accent": country.flagColors.primary,
              "--card-accent-secondary": country.flagColors.secondary,
            }}
          >
            <div className="country-flag-bg" style={{ background: country.flagColors.gradient }}></div>
            <div className="country-card-content">
              <span className="country-emoji">{country.flag}</span>
              <h3 className="country-name">{country.name}</h3>
              <span className="country-timeline">{country.timeline}</span>
              <div className="country-badges">
                {country.dualCitizenship ? (
                  <span className="badge badge-success">Dual Citizenship OK</span>
                ) : (
                  <span className="badge badge-warning">No Dual Citizenship</span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CountrySelector;
