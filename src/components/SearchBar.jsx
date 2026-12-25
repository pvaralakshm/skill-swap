export default function SearchBar({ search, onSearchChange, category, onCategoryChange, categories }) {
  return (
    <div className="skill-controls">
      <label className="search-field">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <span className="visually-hidden">Search skills</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Try “design” or “Java”"
        />
        <kbd>⌘ K</kbd>
      </label>
      <label className="category-select">
        <span className="visually-hidden">Filter by category</span>
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="All skills">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <span className="select-chevron" aria-hidden="true">⌄</span>
      </label>
    </div>
  );
}
