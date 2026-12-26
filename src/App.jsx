export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container nav-row">
          <a href="#home" className="brand">Muhammad Danish</a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero container">
          <img
            src="/avatar.svg"
            alt="Portrait avatar with initials MD for Muhammad Danish"
            className="avatar"
          />
          <div>
            <h1>Hi, I am Muhammad Danish</h1>
            <p className="subtitle">
              BSCS Student (023-24-0133) at Sukkur IBA University. Learning full-stack web
              development and building simple, responsive React apps.
            </p>
            <a href="#contact" className="btn">Get in touch</a>
          </div>
        </section>

        <section id="projects" className="section container">
          <h2>Projects</h2>
          <div className="grid">
            <article className="card">
              <h3>Library Book List</h3>
              <p>A React app demonstrating props and dynamic list rendering for books.</p>
            </article>
            <article className="card">
              <h3>DOM To-Do App</h3>
              <p>Vanilla JavaScript task manager supporting add, mark done, and delete.</p>
            </article>
            <article className="card">
              <h3>Users Fetcher</h3>
              <p>React app using useEffect to fetch and display user records from an API.</p>
            </article>
          </div>
        </section>

        <section id="skills" className="section container">
          <h2>Skills</h2>
          <ul className="skills-list">
            <li>HTML5 &amp; Semantic Markup</li>
            <li>CSS3 &amp; Responsive Design</li>
            <li>JavaScript (ES6+)</li>
            <li>React &amp; Vite</li>
            <li>Git &amp; GitHub</li>
          </ul>
        </section>

        <section id="contact" className="section container">
          <h2>Contact</h2>
          <p>Name: Muhammad Danish</p>
          <p>CMS ID: 023-24-0133</p>
          <p>Section: BSCS-V-E</p>
          <p>Email: danish@example.com</p>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Muhammad Danish. Built with React &amp; Vite.</p>
        </div>
      </footer>
    </div>
  )
}
