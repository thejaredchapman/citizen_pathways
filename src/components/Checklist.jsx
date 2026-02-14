import "./Checklist.css";

function Checklist({ items, checkedItems, onToggle, accentColor }) {
  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <div className="checklist">
      {categories.map((category) => {
        const categoryItems = items
          .map((item, index) => ({ ...item, originalIndex: index }))
          .filter((item) => item.category === category);

        const categoryChecked = categoryItems.filter((item) => checkedItems[item.originalIndex]).length;

        return (
          <div key={category} className="checklist-category">
            <div className="category-header">
              <h4 className="category-name">{category}</h4>
              <span className="category-count">
                {categoryChecked}/{categoryItems.length}
              </span>
            </div>
            <div className="category-items">
              {categoryItems.map((item) => (
                <label
                  key={item.originalIndex}
                  className={`checklist-item ${checkedItems[item.originalIndex] ? "checked" : ""}`}
                >
                  <div className="checkbox-wrapper">
                    <input
                      type="checkbox"
                      checked={!!checkedItems[item.originalIndex]}
                      onChange={() => onToggle(item.originalIndex)}
                    />
                    <div
                      className="custom-checkbox"
                      style={checkedItems[item.originalIndex] ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                    >
                      {checkedItems[item.originalIndex] && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="checklist-text">{item.task}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Checklist;
