import { useRef } from "react";
import "../styles/layout.css";

export default function Layout() {
  const footerRef = useRef<HTMLElement | null>(null);

  const scrollToBottom = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="layout-container">
      <header className="layout-header">
        <div className="logo-wrapper">
          <img className="logo" src="../../public/logo.png" alt="Logo" />
        </div>
        <div className="header-content">
          <h1 className="site-title">Start Up Site</h1>
          <button className="btn-scroll" onClick={scrollToBottom}>
            About
          </button>
        </div>
      </header>

      <main className="layout-main">
        <section className="download-section">
          <a href="dd" download="dd" className="download-link">
            Download FCC
          </a>
        </section>
      </main>

      <footer className="layout-footer" ref={footerRef}>
        <p>© 2025 Start Up Site. All rights reserved.</p>
      </footer>
    </div>
  );
}
