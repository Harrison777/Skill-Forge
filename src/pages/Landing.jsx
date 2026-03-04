import { Link } from "react-router-dom";



const PROCESS = [
    {
        icon: "local_fire_department",
        title: "🔥 Heat Treatment",
        desc: "Intensive theory modules that deliver the foundational knowledge required for mastery. Skill Forge surfaces curated learning paths so you absorb core concepts before ever touching a project.",
        color: "#FF6A00",
    },
    {
        icon: "hardware",
        title: "🔨 Anvil Shaping",
        desc: "Hands-on projects and guided simulations where Skill Forge hammers your knowledge into applicable, real-world skills — with built-in checkpoints to keep you on track.",
        color: "#FF9E2C",
    },
    {
        icon: "shutter_speed",
        title: "🌊 Quench & Temper",
        desc: "Rigorous assessments and AI-driven feedback loops that solidify your expertise. Skill Forge scores your work, highlights weak spots, and prepares you for the field with confidence.",
        color: "#C43C00",
    },
];

export default function Landing() {
    return (
        <div style={{ minHeight: "100vh", background: "#0A0A0B", color: "#fff", fontFamily: "'Inter', sans-serif" }}>

            {/* Hero Section */}
            <section style={{
                position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", textAlign: "center",
                overflow: "hidden", paddingTop: 72,
            }}>
                {/* Background Banner */}
                <div style={{
                    position: "absolute", inset: 0, zIndex: 0,
                    backgroundImage: "url('/images/skill forge.jpg')",
                    backgroundSize: "cover", backgroundPosition: "center",
                    opacity: 0.3,
                }} />
                {/* Gradient overlay */}
                <div style={{
                    position: "absolute", inset: 0, zIndex: 1,
                    background: "linear-gradient(to bottom, rgba(10,10,11,0.6) 0%, rgba(10,10,11,0.85) 60%, #0A0A0B 100%)",
                }} />
                {/* Ember glow */}
                <div style={{
                    position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)",
                    width: 600, height: 600, borderRadius: "50%",
                    background: "rgba(255,106,0,0.15)", filter: "blur(120px)",
                    zIndex: 1, animation: "ember-pulse 4s ease-in-out infinite",
                }} />

                <div style={{ position: "relative", zIndex: 2, maxWidth: 900, padding: "0 24px" }}>
                    {/* Logo */}
                    <img src="/images/Gemini_Generated_Image_tko2n2tko2n2tko2.jpg" alt="Skill Forge Logo"
                        style={{
                            width: 100, height: 100, borderRadius: "50%", objectFit: "cover",
                            margin: "0 auto 32px", display: "block",
                            border: "3px solid rgba(255,158,44,0.5)",
                            boxShadow: "0 0 40px rgba(255,158,44,0.4)",
                        }} />

                    <h1 style={{
                        fontFamily: "'Rajdhani', sans-serif", fontWeight: 800,
                        fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 1, letterSpacing: -2,
                        textTransform: "uppercase", marginBottom: 24,
                    }}>
                        Forge Your{" "}
                        <span style={{
                            background: "linear-gradient(90deg, #FF6A00, #C43C00)",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                        }}>Destiny!!</span>
                    </h1>

                    <p style={{
                        maxWidth: 640, margin: "0 auto 40px", fontSize: 18, lineHeight: 1.7,
                        color: "#94a3b8", fontWeight: 300,
                    }}>
                        Use our skill builder to enhance your OpenClaw agents.
                    </p>

                    <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                        <Link to="/forge" style={{
                            position: "relative", display: "inline-flex", alignItems: "center", gap: 8,
                            background: "linear-gradient(135deg, #FF6A00, #C43C00)",
                            color: "#000", padding: "14px 36px", borderRadius: 8,
                            fontSize: 16, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5,
                            textDecoration: "none", fontFamily: "'Rajdhani', sans-serif",
                            boxShadow: "0 0 30px rgba(255,106,0,0.4)",
                            transition: "all 0.3s",
                        }}>
                            Start Forging
                            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>bolt</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Wide Banner Section */}
            <section style={{ position: "relative", overflow: "hidden" }}>
                <div style={{
                    position: "relative", height: 280,
                    backgroundImage: "url('/images/Gemini_Generated_Image_7kexse7kexse7kex.jpg')",
                    backgroundSize: "cover", backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                }}>
                    <div style={{
                        position: "absolute", inset: 0,
                        background: "linear-gradient(to bottom, #0A0A0B, rgba(10,10,11,0.4), #0A0A0B)",
                    }} />
                </div>
            </section>

            {/* Forge Process */}
            <section style={{ padding: "80px 32px", maxWidth: 1100, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: 56 }}>
                    <h2 style={{
                        fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
                        fontSize: 42, textTransform: "uppercase", letterSpacing: 2,
                    }}>
                        The <span style={{ color: "#FF9E2C" }}>Forge</span> Process
                    </h2>
                    <p style={{ color: "#64748b", fontSize: 16, maxWidth: 600, margin: "12px auto 0", lineHeight: 1.7 }}>
                        Our methodology combines cognitive science with practical application,
                        ensuring every skill you forge is durable and sharp.
                    </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
                    {PROCESS.map((p, i) => (
                        <div key={i} style={{
                            padding: 32, borderRadius: 16,
                            background: "#111113", border: "1px solid #1f1f23",
                            transition: "all 0.3s", cursor: "default",
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.borderColor = `${p.color}60`}
                            onMouseLeave={(e) => e.currentTarget.style.borderColor = "#1f1f23"}
                        >
                            <div style={{
                                width: 48, height: 48, borderRadius: 10,
                                background: `${p.color}15`, display: "flex", alignItems: "center", justifyContent: "center",
                                marginBottom: 20,
                            }}>
                                <span className="material-symbols-outlined" style={{ color: p.color, fontSize: 28 }}>{p.icon}</span>
                            </div>
                            <h4 style={{
                                fontFamily: "'Rajdhani', sans-serif", fontSize: 22, fontWeight: 700,
                                marginBottom: 10, textTransform: "uppercase",
                            }}>{p.title}</h4>
                            <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>{p.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                borderTop: "1px solid #1f1f23", padding: "40px 32px",
                textAlign: "center", color: "#64748b", fontSize: 13,
            }}>
                <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 16 }}>
                    {["Terms", "Privacy", "Contact"].map((l) => (
                        <a key={l} href="#" style={{ color: "#64748b", textDecoration: "none", transition: "color 0.2s" }}
                            onMouseEnter={(e) => e.currentTarget.style.color = "#FF9E2C"}
                            onMouseLeave={(e) => e.currentTarget.style.color = "#64748b"}
                        >{l}</a>
                    ))}
                </div>
                <p>© 2025 Skill Forge. Built for Greatness.</p>
            </footer>

            {/* Keyframe animation */}
            <style>{`
        @keyframes ember-pulse {
          0%, 100% { opacity: 0.4; filter: blur(40px); }
          50% { opacity: 0.7; filter: blur(60px); }
        }
      `}</style>
        </div>
    );
}
