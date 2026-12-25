export default function Hero({ memberCount }) {
  return (
    <section className="hero page-shell" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><span className="status-dot" /> A little knowledge goes a long way</span>
        <h1>Know something.<br />Learn <span className="highlight-word">anything.</span></h1>
        <p className="hero-description">
          Swap skills with students who get it. Teach what you love, learn what you need —
          no money, no pressure, just people helping people.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#explore">Find your next skill <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#share">I have something to teach <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-proof">
          <div className="avatar-stack" aria-hidden="true">
            <span className="mini-avatar avatar-coral">M</span>
            <span className="mini-avatar avatar-blue">J</span>
            <span className="mini-avatar avatar-lilac">S</span>
            <span className="mini-avatar avatar-green">A</span>
          </div>
          <p><strong>{memberCount + 240} curious minds</strong><br />already learning together</p>
        </div>
      </div>
      <div className="hero-art" role="img" aria-label="Illustration of a student learning at a laptop">
        <div className="art-sun" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <svg className="hero-illustration" viewBox="0 0 520 436" aria-hidden="true">
          <ellipse cx="260" cy="369" rx="166" ry="25" fill="#cfd8c5" />
          <path d="M195 276c0-42 24-67 65-67s65 25 65 67v65H195z" fill="#829375" />
          <path d="M207 157c0-39 21-62 53-62 33 0 54 23 54 62v18H207z" fill="#342e29" />
          <ellipse cx="260" cy="159" rx="42" ry="49" fill="#d89e78" />
          <path d="M218 149c2-42 24-59 50-59 26 0 43 19 43 47-13-4-22-13-27-23-14 16-37 25-66 26z" fill="#342e29" />
          <path d="M219 163c-4-8-12-5-12 3 0 8 7 12 13 10m80-13c4-8 12-5 12 3 0 8-7 12-13 10" fill="#d89e78" />
          <ellipse cx="246" cy="161" rx="3" ry="2" fill="#392f2a" />
          <ellipse cx="274" cy="161" rx="3" ry="2" fill="#392f2a" />
          <path d="M251 181c6 5 13 5 19 0" fill="none" stroke="#995f4c" strokeWidth="2" strokeLinecap="round" />
          <path d="M232 208v18m56-18v18" stroke="#d89e78" strokeWidth="15" strokeLinecap="round" />
          <path d="M178 315h164l14 14H164z" fill="#657557" />
          <rect x="187" y="235" width="146" height="82" rx="8" fill="#586b4d" />
          <rect x="194" y="242" width="132" height="68" rx="4" fill="#edf1e4" />
          <rect x="204" y="253" width="55" height="5" rx="2.5" fill="#9db77e" />
          <rect x="204" y="264" width="93" height="4" rx="2" fill="#c4ceba" />
          <rect x="204" y="273" width="77" height="4" rx="2" fill="#c4ceba" />
          <rect x="204" y="286" width="34" height="14" rx="3" fill="#d8e6c6" />
          <path d="M242 341h37" stroke="#9e795f" strokeWidth="5" strokeLinecap="round" />
          <path d="M129 352h262" stroke="#a77c5e" strokeWidth="12" strokeLinecap="round" />
          <path d="M157 359v41m204-41v41" stroke="#a77c5e" strokeWidth="9" strokeLinecap="round" />
          <path d="M115 349c-1-25 1-41 13-54 9 14 12 30 9 54m-17-23-15-17m20 9 14-17" fill="#879d72" stroke="#718a5c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M392 346v-31m-1 16-13-13m14 7 13-15" fill="none" stroke="#829375" strokeWidth="5" strokeLinecap="round" />
          <path d="M376 346h31" stroke="#bc886b" strokeWidth="6" strokeLinecap="round" />
        </svg>
        <span className="art-spark spark-one">✳</span>
        <span className="art-spark spark-two">✦</span>
        <span className="art-spark spark-three">✳</span>
        <div className="art-caption"><span className="caption-dot" /> Better together, by design</div>
      </div>
      <a className="hero-scroll" href="#explore"><span className="scroll-line" /> A good place to start <span aria-hidden="true">↓</span></a>
    </section>
  );
}
