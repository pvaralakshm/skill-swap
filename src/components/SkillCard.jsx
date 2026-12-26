export default function SkillCard({ skill }) {
  return (
    <article className="skill-card">
      <div className={`skill-illustration illustration-${skill.color}`}>
        <span className="skill-illustration-mark">{skill.icon}</span>
        <span className="skill-level">{skill.level}</span>
        <span className="illustration-spark" aria-hidden="true">✦</span>
      </div>
      <div className="skill-card-content">
        <div className="skill-card-meta">
          <span className="category-label">{skill.category}</span>
          <span className="skill-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{skill.name}</h3>
        <p>{skill.description}</p>
        {skill.isCommunity ? (
          <span className="skill-learn-link">Shared by a community member</span>
        ) : (
          <a
            className="skill-learn-link"
            href={skill.learningUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Learn ${skill.name} online (opens in a new tab)`}
          >
            Start learning <span aria-hidden="true">↗</span>
          </a>
        )}
        <div className="skill-mentor">
          <span className={`mentor-avatar mentor-${skill.color}`} aria-hidden="true">{skill.initials}</span>
          <span>{skill.isCommunity ? 'Offered by' : 'Learn with'} <strong>{skill.mentor}</strong></span>
          <span className="mentor-online" title="Available to connect" />
        </div>
      </div>
    </article>
  );
}
