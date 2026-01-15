import { Link } from "react-router-dom";
import { LuSquarePlus, LuMoon, LuSun } from "react-icons/lu";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(prefersDark);
    updateTheme(prefersDark);
  }, []);

  const updateTheme = (dark) => {
    document.body.classList.remove(dark ? "light-mode" : "dark-mode");
    document.body.classList.add(dark ? "dark-mode" : "light-mode");
  };

  const toggleColorMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    updateTheme(newDark);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-title">
            Product Store 🛒
          </Link>

          <div className="navbar-actions">
            <Link to="/create">
              <button className="btn-icon" title="Add Product">
                <LuSquarePlus fontSize={20} />
              </button>
            </Link>
            <button className="btn-icon" onClick={toggleColorMode} title="Toggle theme">
              {isDark ? <LuSun size={20} /> : <LuMoon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;