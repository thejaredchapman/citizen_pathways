import { useState } from "react";
import PathwayCard from "./PathwayCard";
import Checklist from "./Checklist";
import { generatePDF } from "../utils/pdfGenerator";
import "./CountryDetail.css";

function CountryDetail({ country, onBack }) {
  const [checkedItems, setCheckedItems] = useState({});
  const [activeTab, setActiveTab] = useState("pathways");

  const toggleCheck = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const checkAll = () => {
    const allChecked = {};
    country.preMoveChecklist.forEach((_, i) => {
      allChecked[i] = true;
    });
    setCheckedItems(allChecked);
  };

  const uncheckAll = () => {
    setCheckedItems({});
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalCount = country.preMoveChecklist.length;
  const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;

  const handleDownloadPDF = () => {
    generatePDF(country, checkedItems);
  };

  return (
    <div className="country-detail">
      <div className="detail-top-bar">
        <button className="back-button" onClick={onBack}>
          &larr; All Countries
        </button>
        <button className="pdf-button" onClick={handleDownloadPDF}>
          Download PDF Checklist
        </button>
      </div>

      <div className="detail-hero" style={{ borderColor: country.flagColors.primary }}>
        <div className="hero-flag">{country.flag}</div>
        <div className="hero-info">
          <h2 className="hero-country-name">{country.name}</h2>
          <p className="hero-summary">{country.summary}</p>
          <div className="hero-meta">
            <div className="meta-item">
              <span className="meta-label">Timeline</span>
              <span className="meta-value">{country.timeline}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Est. Cost</span>
              <span className="meta-value">{country.costEstimate}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Language</span>
              <span className="meta-value">{country.language}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Dual Citizenship</span>
              <span className={`meta-value ${country.dualCitizenship ? "text-success" : "text-warning"}`}>
                {country.dualCitizenship ? "Allowed" : "Not Allowed"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="detail-tabs">
        <button
          className={`tab-button ${activeTab === "pathways" ? "active" : ""}`}
          onClick={() => setActiveTab("pathways")}
          style={activeTab === "pathways" ? { borderColor: country.flagColors.primary, color: country.flagColors.primary } : {}}
        >
          Citizenship Pathways
        </button>
        <button
          className={`tab-button ${activeTab === "checklist" ? "active" : ""}`}
          onClick={() => setActiveTab("checklist")}
          style={activeTab === "checklist" ? { borderColor: country.flagColors.primary, color: country.flagColors.primary } : {}}
        >
          Relocation Checklist ({checkedCount}/{totalCount})
        </button>
      </div>

      {activeTab === "pathways" && (
        <div className="pathways-section">
          {country.pathways.map((pathway, index) => (
            <PathwayCard key={index} pathway={pathway} accentColor={country.flagColors.primary} index={index} />
          ))}
        </div>
      )}

      {activeTab === "checklist" && (
        <div className="checklist-section">
          <div className="checklist-header">
            <div className="progress-info">
              <h3>Pre-Move Checklist</h3>
              <span className="progress-text">
                {checkedCount} of {totalCount} completed
              </span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${progress}%`,
                  backgroundColor: country.flagColors.primary,
                }}
              ></div>
            </div>
            <div className="checklist-actions">
              <button className="action-btn" onClick={checkAll}>
                Check All
              </button>
              <button className="action-btn" onClick={uncheckAll}>
                Uncheck All
              </button>
              <button className="action-btn action-btn-primary" onClick={handleDownloadPDF}>
                Download PDF
              </button>
            </div>
          </div>
          <Checklist
            items={country.preMoveChecklist}
            checkedItems={checkedItems}
            onToggle={toggleCheck}
            accentColor={country.flagColors.primary}
          />
        </div>
      )}
    </div>
  );
}

export default CountryDetail;
