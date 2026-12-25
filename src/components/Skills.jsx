import SkillCard from './SkillCard.jsx';
import SearchBar from './SearchBar.jsx';

export default function Skills({
  skills,
  categories,
  search,
  onSearchChange,
  category,
  onCategoryChange,
  onReset,
}) {
  return (
    <section className="skills-section section-shell" id="explore">
      <div className="section-heading">
        <div>
          <span className="eyebrow section-eyebrow">THE GOOD STUFF</span>
          <h2>Trade a skill.<br /><span>Find your people.</span></h2>
        </div>
        <p>Everyone has something to teach. Start with something that sounds like you.</p>
      </div>
      <SearchBar
        search={search}
        onSearchChange={onSearchChange}
        category={category}
        onCategoryChange={onCategoryChange}
        categories={categories}
      />
      {skills.length > 0 ? (
        <div className="skills-grid">
          {skills.map((skill) => <SkillCard key={skill.id} skill={skill} />)}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <span className="empty-state-icon">⌕</span>
          <h3>No skills found — yet.</h3>
          <p>Try another search, or clear your filters and take a fresh look.</p>
          <button className="button button-outline" type="button" onClick={onReset}>Clear filters</button>
        </div>
      )}
      <div className="browse-note"><span>✳</span> The best swaps start with a simple hello.</div>
    </section>
  );
}
