
export default function Footer() {
  return (
    <footer className="footer">
      <a className="logo" href="#home">
        nexora<span>.</span>
      </a>

      <p>Building better digital experiences.</p>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#showcase">Showcase</a>
        <a href="#contact">Contact</a>
      </div>

      <small>© {new Date().getFullYear()} Nexora. All rights reserved.</small>
    </footer>
  );
}
