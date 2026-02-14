import { useState } from "react";
import "./PathwayCard.css";

function PathwayCard({ pathway, accentColor, index }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div className="pathway-card" style={{ "--pathway-accent": accentColor }}>
      <button className="pathway-header" onClick={() => setExpanded(!expanded)}>
        <div className="pathway-header-info">
          <h3 className="pathway-name">{pathway.name}</h3>
          <span className="pathway-timeline-badge">{pathway.timeline}</span>
        </div>
        <span className={`pathway-chevron ${expanded ? "expanded" : ""}`}>&#9662;</span>
      </button>

      {expanded && (
        <div className="pathway-body">
          <p className="pathway-description">{pathway.description}</p>

          <div className="pathway-steps">
            <h4 className="steps-title">Step-by-Step Process</h4>
            <ol className="steps-list">
              {pathway.steps.map((step, i) => (
                <li key={i} className="step-item">
                  <span className="step-number" style={{ backgroundColor: accentColor }}>
                    {i + 1}
                  </span>
                  <span className="step-text">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

export default PathwayCard;
