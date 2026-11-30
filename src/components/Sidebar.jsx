
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">NB.</div>
      <p className="logo-subtitle">MY CREATIVE SPACE</p>

      <div className="profile-circle">
        <img src="/profile.png.jpeg" alt="Nabanita" />
        <span className="sparkle">✦</span>
      </div>

      <h2 className="sidebar-name">
        Nabanita<br />Bhattacharjee
      </h2>

      <p className="sidebar-role">Computer Science Student</p>

      <nav className="sidebar-menu">
        <a href="#home">01. Home</a>
        <a href="#about">02. About me</a>
        <a href="#skills">03. My skills</a>
        <a href="#projects">04. Projects</a>
        <a href="#education">05. Education</a>
        <a href="#contact">06. Contact</a>
      </nav>

      <div className="sidebar-footer">
        MADE WITH ♥
        <br />
        IN SYLHET, BANGLADESH
      </div>
    </aside>
  );
}

export default Sidebar;



