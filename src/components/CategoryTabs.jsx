import "./CategoryTabs.css";

const DEFAULT_CATEGORIES = ["All", "Mehendi", "Tattoo", "Hair Care", "Pedicure"];

export default function CategoryTabs({
  categories = DEFAULT_CATEGORIES,
  active = "All",
  onChange,
}) {
  return (
    <div className="tabs" role="tablist" aria-label="Filter by category">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          role="tab"
          aria-selected={active === cat}
          className={`tab ${active === cat ? "active" : ""}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}