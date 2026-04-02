import "./App.css"
import { NavLink, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Presets from "./pages/Presets"
import About from "./pages/About"
import NotFound from "./pages/NotFound"

function App() {
  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link"

  return (
    <div className="app-shell">
      <header className="nav">
        <div className="nav-brand">
          <span className="brand-dot" />
          <div>
            <p className="nav-kicker">Audio Lab</p>
            <p className="nav-title">Volume Studio</p>
          </div>
        </div>
        <nav className="nav-links">
          <NavLink className={navLinkClass} to="/" end>
            Dashboard
          </NavLink>
          <NavLink className={navLinkClass} to="/presets">
            Preset
          </NavLink>
          <NavLink className={navLinkClass} to="/about">
            Tentang
          </NavLink>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/presets" element={<Presets />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
