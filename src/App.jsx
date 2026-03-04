import { Routes, Route, Link, useLocation } from "react-router-dom";
import Landing from "./pages/Landing";
import SkillForge from "../skill-forge.jsx";

function Navbar() {
    const location = useLocation();
    const isForge = location.pathname === "/forge";

    if (isForge) return null; // Forge has its own header

    return (
        <nav style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 32px", height: 72,
            background: "rgba(10,10,11,0.85)", backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(255,158,44,0.12)",
        }}>
            <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
                <img src="/images/Gemini_Generated_Image_tko2n2tko2n2tko2.jpg" alt="Skill Forge"
                    style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover", border: "1px solid rgba(255,158,44,0.4)" }} />
                <span style={{
                    fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase",
                    fontFamily: "'Rajdhani', sans-serif", color: "#fff",
                }}>
                    Skill<span style={{ color: "#FF9E2C" }}>Forge</span>
                </span>
            </Link>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                {[
                    { to: "/", label: "Home" },
                    { to: "/forge", label: "Skill Builder" },
                ].map((link) => {
                    const active = location.pathname === link.to;
                    return (
                        <Link key={link.to} to={link.to} style={{
                            color: active ? "#FF9E2C" : "#999",
                            fontSize: 13, fontWeight: 600, textTransform: "uppercase",
                            letterSpacing: 1.5, textDecoration: "none",
                            fontFamily: "'Inter', sans-serif",
                            transition: "color 0.2s",
                        }}>
                            {link.label}
                        </Link>
                    );
                })}
                <Link to="/forge" style={{
                    background: "linear-gradient(135deg, #FF6A00, #FF9E2C)",
                    color: "#000", padding: "8px 20px", borderRadius: 8,
                    fontSize: 13, fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: 1, textDecoration: "none",
                    fontFamily: "'Rajdhani', sans-serif",
                    boxShadow: "0 0 20px rgba(255,158,44,0.3)",
                    transition: "all 0.2s",
                }}>
                    Start Forging ⚡
                </Link>
            </div>
        </nav>
    );
}

export default function App() {
    return (
        <>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Rajdhani:wght@600;700&family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;700&display=swap" rel="stylesheet" />
            <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
            <Navbar />
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/forge" element={<SkillForge />} />
            </Routes>
        </>
    );
}
