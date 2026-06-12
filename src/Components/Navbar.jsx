import { useEffect, useRef, useState } from "react";
import "../Css/Navbar.css";

const navLinks = ["Home", "TV Shows", "Movies", "New & Popular", "My List"];

function Navbar({
  searchOpen,
  setSearchOpen,
  searchQuery,
  setSearchQuery,
  onSearchClose,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && searchOpen) {
        onSearchClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen, onSearchClose]);

  const toggleSearch = () => {
    if (searchOpen) {
      onSearchClose();
    } else {
      setSearchOpen(true);
    }
  };

  return (
    <nav className={`navbar ${scrolled || searchOpen ? "navbar--scrolled" : ""}`}>
      <div className="navbar__left">
        <a href="#" className="navbar__logo" aria-label="Netflix">
          NETFLIX
        </a>
        <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className={link === "Home" ? "navbar__link navbar__link--active" : "navbar__link"}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar__right">
        <div className={`navbar__search ${searchOpen ? "navbar__search--open" : ""}`}>
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          </button>
          <input
            ref={searchInputRef}
            type="text"
            className="navbar__search-input"
            placeholder="Titles, people, genres"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search movies"
          />
        </div>

        <a href="#" className="navbar__kids">
          Kids
        </a>
        <button type="button" className="navbar__icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
          </svg>
        </button>

        <div className="navbar__profile">
          <button
            type="button"
            className="navbar__profile-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-label="Account menu"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
              alt="Profile"
              className="navbar__avatar"
            />
            <span className="navbar__caret">▾</span>
          </button>
          {dropdownOpen && (
            <div className="navbar__dropdown">
              <a href="#">Account</a>
              <a href="#">Help Centre</a>
              <a href="#">Sign out of Netflix</a>
            </div>
          )}
        </div>

        <button
          type="button"
          className="navbar__menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
