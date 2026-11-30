
function PortfolioSections() {
  return (
    <div className="page-content">

      <section className="hero" id="home">
        <div className="hero-text">
          <p className="eyebrow">✦ MY CREATIVE SIDE</p>

          <h1>
            Hello, I'm
            <br />
            <span>Nabanita</span>
            <br />
            Bhattacharjee.
          </h1>

          <h3>Computer Science Student & Creative Learner</h3>

          <p className="intro">
            I love exploring technology, creating meaningful projects
            and expressing my creativity through design. Currently
            learning frontend development and building my journey
            one step at a time.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work →
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <p className="hero-quote">
            ✦ CURIOUS MIND &nbsp; CREATIVE HEART &nbsp; CODING SOUL
          </p>
        </div>

        <div className="hero-image-area">
          <span className="flower flower-one">✿</span>
          <span className="flower flower-two">✿</span>
          <span className="flower flower-three">❀</span>

          <div className="hero-image-frame">
            <img src="/girl.png.jpeg" alt="Nabanita Bhattacharjee" />
          </div>

          <p className="image-caption">A little piece of me ♡</p>
        </div>

        <aside className="about-card">
          <h3>✿ A LITTLE ABOUT ME</h3>
          <p className="small-heading">CURRENTLY LEARNING</p>
          <p>✦ React.js</p>
          <p>✦ Frontend Development</p>
          <p>✦ UI/UX Design</p>

          <p className="small-heading">MY INTERESTS</p>
          <div className="interest-tags">
            <span>Coding</span>
            <span>Art</span>
            <span>Design</span>
            <span>Creativity</span>
          </div>

          <h3 className="dream-title">
            Dream it. Build it.
            <br />
            Improve it.
          </h3>
        </aside>
      </section>

      <section className="content-section" id="about">
        <p className="eyebrow">01 — GET TO KNOW ME</p>
        <h2>About Me <span>♡</span></h2>
        <p>
  I am a Computer Science student passionate about
  technology, coding, and creativity. I enjoy learning
  new skills, exploring innovative ideas, and building
  practical projects. My goal is to become a skilled
  software developer and create meaningful digital solutions.
</p>
      </section>

      <section className="content-section" id="skills">
        <p className="eyebrow">02 — WHAT I CAN DO</p>
        <h2>My Skills</h2>
        <div className="skill-grid">
          <div className="skill-card">🌐 HTML</div>
          <div className="skill-card">🎨 CSS</div>
          <div className="skill-card">⚡ JavaScript</div>
          <div className="skill-card">⚛️ React</div>
          <div className="skill-card">☕ Java</div>
          <div className="skill-card">🗄️ MySQL</div>
        <div className="skill-card">💻 C</div>
<div className="skill-card">💻 C++</div>
<div className="skill-card">🐍 Python</div>
<div className="skill-card">🟢 Node.js</div>
<div className="skill-card">🍃 MongoDB</div>
<div className="skill-card">🐙 Git & GitHub</div>
<div className="skill-card">🎨 Figma</div>
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="project-grid">

  <div className="project-card">
    <h3>🤖 Smart Attendance System</h3>
    <p>
      A smart system for managing student attendance.
    </p>
    <span>React • JavaScript • Database</span>
  </div>

  <div className="project-card">
    <h3>📝 Quiz Mark Testing System</h3>
    <p>
      An interactive quiz application for testing
      knowledge and evaluating marks.
    </p>
    <span>HTML • CSS • JavaScript</span>
  </div>

  <div className="project-card">
    <h3>🍔 CampusBite – Smart Canteen Ordering</h3>
    <p>
      A digital platform for browsing food menus
      and ordering meals.
    </p>
    <span>React • Node.js • MySQL</span>
  </div>

  <div className="project-card">
    <h3>🎮 Snake Game</h3>
    <p>
      A fun classic snake game developed using programming.
    </p>
    <span>Java • Programming</span>
  </div>

</div>
      </section>

      <section className="content-section" id="education">
        <p className="eyebrow">04 — MY JOURNEY</p>
        <h2>Education</h2>
        <div className="education-item">
          <h3>University</h3>
          <p>Bachelor's Degree — Computer Science</p>
        </div>
        <div className="education-item">
          <h3>Higher Secondary Certificate</h3>
          <p>HSC — Batch 2022</p>
        </div>
        <div className="education-item">
          <h3>Secondary School Certificate</h3>
          <p>SSC — Batch 2020</p>
        </div>
      </section>

      <section className="content-section contact-section" id="contact">
        <p className="eyebrow">05 — LET'S CONNECT</p>
        <h2>Send Me a Message ♡</h2>
        <p>Have an idea or want to connect? I would love to hear from you.</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Write your message..." rows="5"></textarea>
          <button type="submit">Send Message →</button>
        </form>
      </section>

    </div>
  );
}

export default PortfolioSections;




