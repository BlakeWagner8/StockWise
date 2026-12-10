import { useState } from "react";
import type { Page } from "../../types/navigation";

interface HeaderProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: Page[] = [
  "Analyze",
  "Market Buzz",
  "Learn",
  "Stock Discovery",
  "Intelligent Discovery",
  "Journal",
];

function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleNavigation(page: Page) {
    onNavigate(page);
    setMobileMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="brand"
          onClick={() => handleNavigation("Home")}
          aria-label="StockWise home"
        >
          <span className="brand-mark">S</span>
          <span className="brand-name">StockWise</span>
        </button>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${mobileMenuOpen ? "main-nav-open" : ""}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-link ${
                activePage === item ? "nav-link-active" : ""
              }`}
              onClick={() => handleNavigation(item)}
            >
              {item}
            </button>
          ))}

          <button
            className="profile-button"
            onClick={() => handleNavigation("Profile")}
            aria-label="Profile"
            title="Profile"
          >
            <span>BW</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
