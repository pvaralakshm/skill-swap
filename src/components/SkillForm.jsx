import { useState } from 'react';

const emptyForm = {
  name: '',
  email: '',
  teach: '',
  learn: '',
  learningFormat: '',
  availability: '',
};

export default function SkillForm({ onSaveProfile }) {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setMessage('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    const result = onSaveProfile({ ...form, id: `${Date.now()}-${form.email}` });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setForm(emptyForm);
    setMessage(`${result.name}, your skill "${form.teach.trim()}" is now listed in Explore skills on this browser.`);
  }

  return (
    <section className="share-section section-shell" id="share">
      <div className="share-copy">
        <span className="eyebrow section-eyebrow">YOUR TURN, FRIEND</span>
        <h2>Good at something?<br /><span>Pass it on.</span></h2>
        <p>Pick up a skill while you pass one along. That's how a community gets better, one swap at a time.</p>
        <div className="share-promise">
          <span className="promise-icon">✳</span>
          <div><strong>No money changes hands.</strong><span>Your curiosity is more than enough.</span></div>
        </div>
      </div>
      <div className="form-card">
        <div className="form-card-heading">
          <div><span className="form-step">A GOOD FIRST STEP</span><h3>Let's make a little match.</h3></div>
          <span className="form-doodle" aria-hidden="true">↗</span>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your name
              <input name="name" value={form.name} onChange={handleChange} placeholder="What should we call you?" required maxLength={80} />
            </label>
            <label>
              Email address
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required maxLength={254} />
            </label>
          </div>
          <label>
            Something I can teach
            <input name="teach" value={form.teach} onChange={handleChange} placeholder="e.g. watercolor, Python, baking..." required maxLength={100} />
          </label>
          <label>
            Something I'd love to learn
            <input name="learn" value={form.learn} onChange={handleChange} placeholder="e.g. guitar, public speaking..." required maxLength={100} />
          </label>
          <div className="form-row">
            <label>
              Preferred learning format
              <select name="learningFormat" value={form.learningFormat} onChange={handleChange}>
                <option value="">Choose one (optional)</option>
                <option value="Online">Online</option>
                <option value="In person">In person</option>
                <option value="Either">Either works</option>
              </select>
            </label>
            <label>
              Availability
              <input name="availability" value={form.availability} onChange={handleChange} placeholder="e.g. weekday evenings" maxLength={100} />
            </label>
          </div>
          <button className="button button-dark form-submit" type="submit">Find my kind of people <span aria-hidden="true">↗</span></button>
          {message && <p className="form-message success-message" role="status">{message}</p>}
          {error && <p className="form-message error-message" role="alert">{error}</p>}
          <p className="form-privacy">Just your community, no spam. Promise.</p>
        </form>
      </div>
    </section>
  );
}
