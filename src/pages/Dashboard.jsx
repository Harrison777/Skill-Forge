import { Link } from "react-router-dom";
import { useState } from "react";

const NAV_ITEMS = [
    { icon: "grid_view", label: "Arsenal", id: "arsenal" },
    { icon: "account_tree", label: "Skill Tree", id: "tree" },
    { icon: "inventory_2", label: "Inventory", id: "inventory" },
    { icon: "military_tech", label: "Achievements", id: "achievements" },
];

const SKILL_CARDS = [
    {
        icon: "swords", name: "Ember Blade", desc: "A razor-sharp edge forged in the heart of a dying star.",
        status: "Mastered", level: 45, unlocked: true,
    },
    {
        icon: "shield", name: "Bulwark Shield", desc: "Carbon-fiber reinforced plate with heat-deflection layers.",
        status: "Active", level: 32, unlocked: true,
    },
    {
        icon: "handyman", name: "Titan Hammer", desc: "Heavy industrial crushing tool used by the first forge masters.",
        status: null, level: null, unlocked: false, lockMsg: "Requires Level 50",
    },
    {
        icon: "medication", name: "Fire Draught", desc: "A potent elixir that grants temporary heat resistance.",
        status: null, level: null, unlocked: true, extra: "8 Units Remaining",
    },
    {
        icon: "carpenter", name: "War Axe", desc: "Dual-bladed hydraulic axe designed for heavy breaches.",
        status: null, level: 18, unlocked: true,
    },
    {
        icon: "bolt", name: "Arc Rail", desc: "Experimental electric pulse weapon using core energy.",
        status: null, level: null, unlocked: false, lockMsg: "Unlock in Story Chapter 4",
    },
    {
        icon: "engineering", name: "Forge Helm", desc: "Tactical HUD integrated headgear with thermal vision.",
        status: null, level: null, unlocked: false, lockMsg: "Requires Rank: Artisan",
    },
];

const FILTERS = ["All Weapons", "Melee", "Ranged", "Magic", "Defense"];

const CARD_UNLOCKED = {
    background: "#1F1F23", borderRadius: 12, padding: 24,
    border: "1px solid rgba(255,158,44,0.3)",
    boxShadow: "inset 0 0 10px rgba(255,158,44,0.1)",
    transition: "all 0.25s", cursor: "pointer", position: "relative",
};

const CARD_LOCKED = {
    background: "rgba(10,10,11,0.4)", borderRadius: 12, padding: 24,
    border: "1px solid rgba(63,63,70,0.5)",
    opacity: 0.7, filter: "grayscale(100%)", transition: "all 0.25s",
    cursor: "default", position: "relative",
};

export default function Dashboard() {
    const [activeNav, setActiveNav] = useState("arsenal");
    const [activeFilter, setActiveFilter] = useState(0);

    return (
        <div style={{
            minHeight: "100vh", background: "#0A0A0B", color: "#e2e8f0",
            fontFamily: "'Inter', sans-serif", display: "flex", paddingTop: 72,
        }}>
            {/* Sidebar */}
            <aside style={{
                width: 240, position: "fixed", top: 72, bottom: 0, left: 0,
                borderRight: "1px solid #3F3F46", background: "#0A0A0B",
                display: "flex", flexDirection: "column", zIndex: 10,
            }}>
                <div style={{ padding: "24px 16px 12px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "#64748b" }}>
                    Navigation
                </div>
                <nav style={{ flex: 1, padding: "4px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
                    {NAV_ITEMS.map((item) => {
                        const active = activeNav === item.id;
                        return (
                            <button key={item.id} onClick={() => setActiveNav(item.id)} style={{
                                display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
                                borderRadius: 8, border: "none", cursor: "pointer",
                                background: active ? "linear-gradient(90deg, rgba(255,158,44,0.1), transparent)" : "transparent",
                                borderRight: active ? "3px solid #FF9E2C" : "3px solid transparent",
                                color: active ? "#FF9E2C" : "#64748b",
                                fontSize: 14, fontWeight: 500, fontFamily: "'Inter', sans-serif",
                                transition: "all 0.2s", textAlign: "left",
                            }}>
                                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{item.icon}</span>
                                {item.label}
                            </button>
                        );
                    })}

                    <div style={{ padding: "20px 16px 8px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "#64748b" }}>
                        Resources
                    </div>
                    <Link to="/forge" style={{
                        display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
                        borderRadius: 8, textDecoration: "none",
                        color: "#64748b", fontSize: 14, fontWeight: 500,
                        transition: "all 0.2s",
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#FF9E2C"; e.currentTarget.style.background = "rgba(255,158,44,0.06)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.background = "transparent"; }}
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>local_fire_department</span>
                        Forge Master
                    </Link>
                </nav>

                {/* Heat Level */}
                <div style={{ padding: 16, borderTop: "1px solid #3F3F46" }}>
                    <div style={{ background: "#1F1F23", padding: 16, borderRadius: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                            <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "#64748b" }}>Heat Level</span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: "#FF9E2C" }}>82%</span>
                        </div>
                        <div style={{ height: 6, background: "#3F3F46", borderRadius: 4, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: "82%", background: "#FF9E2C", borderRadius: 4, boxShadow: "0 0 10px rgba(255,158,44,0.4)" }} />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, marginLeft: 240, display: "flex", flexDirection: "column", minHeight: "calc(100vh - 72px)" }}>
                {/* Header */}
                <header style={{
                    height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "0 32px", borderBottom: "1px solid #3F3F46",
                    background: "rgba(10,10,11,0.5)", backdropFilter: "blur(12px)",
                }}>
                    <h1 style={{
                        fontFamily: "'Rajdhani', sans-serif", fontSize: 24, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: 1,
                    }}>
                        Arsenal <span style={{ color: "#3F3F46", fontWeight: 400 }}>/ Mastery</span>
                    </h1>
                    <div style={{
                        display: "flex", alignItems: "center", gap: 16,
                        background: "#1F1F23", padding: "8px 20px", borderRadius: 999,
                        border: "1px solid #3F3F46",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#f59e0b", fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                            <span style={{ fontSize: 13, fontWeight: 700 }}>12,450</span>
                        </div>
                        <div style={{ width: 1, height: 16, background: "#3F3F46" }} />
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#FF9E2C", fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                            <span style={{ fontSize: 13, fontWeight: 700 }}>450</span>
                        </div>
                    </div>
                </header>

                {/* Content area */}
                <div style={{
                    flex: 1, padding: 32, overflow: "auto",
                    backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,158,44,0.04) 0%, transparent 70%)",
                }}>
                    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                        {/* Filters */}
                        <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
                            {FILTERS.map((f, i) => (
                                <button key={f} onClick={() => setActiveFilter(i)} style={{
                                    padding: "8px 20px",
                                    background: i === activeFilter ? "#FF9E2C" : "#1F1F23",
                                    color: i === activeFilter ? "#000" : "#64748b",
                                    border: "none", borderRadius: 8, cursor: "pointer",
                                    fontWeight: 700, fontSize: 13, fontFamily: "'Inter', sans-serif",
                                    boxShadow: i === activeFilter ? "0 0 15px rgba(255,158,44,0.4)" : "none",
                                    transition: "all 0.2s",
                                }}>{f}</button>
                            ))}
                        </div>

                        {/* Skill Grid */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
                            {SKILL_CARDS.map((card, i) => (
                                <div key={i}
                                    style={card.unlocked ? { ...CARD_UNLOCKED } : { ...CARD_LOCKED }}
                                    onMouseEnter={(e) => {
                                        if (card.unlocked) e.currentTarget.style.transform = "scale(1.02)";
                                        else e.currentTarget.style.filter = "grayscale(0%)";
                                    }}
                                    onMouseLeave={(e) => {
                                        if (card.unlocked) e.currentTarget.style.transform = "scale(1)";
                                        else e.currentTarget.style.filter = "grayscale(100%)";
                                    }}
                                >
                                    {/* Lock overlay */}
                                    {!card.unlocked && (
                                        <div style={{
                                            position: "absolute", inset: 0, display: "flex",
                                            alignItems: "center", justifyContent: "center", zIndex: 2,
                                        }}>
                                            <div style={{
                                                background: "rgba(31,31,35,0.8)", backdropFilter: "blur(4px)",
                                                padding: 12, borderRadius: "50%", border: "1px solid #3F3F46",
                                            }}>
                                                <span className="material-symbols-outlined" style={{ color: "#64748b" }}>lock</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Card header */}
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                                        <div style={{
                                            width: 48, height: 48, borderRadius: 10,
                                            background: card.unlocked ? "rgba(255,158,44,0.1)" : "#1F1F23",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                        }}>
                                            <span className="material-symbols-outlined" style={{
                                                color: card.unlocked ? "#FF9E2C" : "#64748b", fontSize: 28,
                                            }}>{card.icon}</span>
                                        </div>
                                        {card.status && (
                                            <span style={{
                                                fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                                                padding: "4px 10px", borderRadius: 6,
                                                background: "#FF9E2C", color: "#000",
                                            }}>{card.status}</span>
                                        )}
                                    </div>

                                    <h3 style={{
                                        fontFamily: "'Rajdhani', sans-serif", fontSize: 20, fontWeight: 700,
                                        textTransform: "uppercase", marginBottom: 4,
                                    }}>{card.name}</h3>
                                    <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14, lineHeight: 1.5 }}>{card.desc}</p>

                                    {/* Footer */}
                                    {card.unlocked ? (
                                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                            <div style={{ display: "flex", gap: -8 }}>
                                                <div style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid #1F1F23", background: "#475569" }} />
                                            </div>
                                            <span style={{ fontSize: 12, fontWeight: 700, color: "#64748b", fontStyle: "italic" }}>
                                                {card.extra || (card.level ? `Level ${card.level}` : "")}
                                            </span>
                                        </div>
                                    ) : (
                                        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #3F3F46" }}>
                                            <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#FF9E2C" }}>
                                                {card.lockMsg}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Forge New Weapon card */}
                            <div style={{
                                borderRadius: 12, padding: 24, border: "2px dashed #3F3F46",
                                display: "flex", flexDirection: "column", alignItems: "center",
                                justifyContent: "center", textAlign: "center", cursor: "pointer",
                                transition: "all 0.25s", minHeight: 200,
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,158,44,0.5)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#3F3F46"; }}
                            >
                                <Link to="/forge" style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center" }}>
                                    <div style={{
                                        width: 48, height: 48, borderRadius: "50%", background: "#1F1F23",
                                        display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
                                    }}>
                                        <span className="material-symbols-outlined" style={{ color: "#FF9E2C" }}>add</span>
                                    </div>
                                    <span style={{
                                        fontFamily: "'Rajdhani', sans-serif", fontWeight: 700,
                                        textTransform: "uppercase", color: "#64748b", fontSize: 15,
                                    }}>Forge New Weapon</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Active Loadout Panel */}
                <div style={{
                    position: "fixed", right: 32, bottom: 32,
                    width: 300, background: "#1F1F23", borderRadius: 16,
                    border: "1px solid #3F3F46", padding: 24,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5)", zIndex: 20,
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                        <img src="/images/skill forge.jpg" alt="Active Weapon"
                            style={{
                                width: 56, height: 56, borderRadius: 10, objectFit: "cover",
                                border: "1px solid rgba(255,158,44,0.4)",
                            }} />
                        <div>
                            <h4 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, textTransform: "uppercase", fontSize: 16 }}>Active Loadout</h4>
                            <p style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 2 }}>Mastery Level 45</p>
                        </div>
                    </div>

                    {[
                        { label: "Heat Damage", value: "850", pct: 85, color: "#FF9E2C" },
                        { label: "Durability", value: "1,200", pct: 60, color: "#60a5fa" },
                        { label: "Reforge Potential", value: "High", pct: 90, color: "#4ade80" },
                    ].map((stat, i) => (
                        <div key={i} style={{ marginBottom: i < 2 ? 14 : 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#64748b", marginBottom: 4 }}>
                                <span>{stat.label}</span>
                                <span>{stat.value}</span>
                            </div>
                            <div style={{ height: 4, background: "#3F3F46", borderRadius: 3 }}>
                                <div style={{ height: "100%", width: `${stat.pct}%`, background: stat.color, borderRadius: 3 }} />
                            </div>
                        </div>
                    ))}

                    <Link to="/forge" style={{
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                        width: "100%", marginTop: 20, padding: "12px 0",
                        background: "#FF9E2C", color: "#000", borderRadius: 10,
                        fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, fontSize: 13,
                        textDecoration: "none", fontFamily: "'Rajdhani', sans-serif",
                        boxShadow: "0 0 25px rgba(255,158,44,0.5)",
                        transition: "all 0.2s",
                    }}>
                        <span className="material-symbols-outlined" style={{ fontSize: 16 }}>auto_fix_high</span>
                        Reforge Weapon
                    </Link>
                </div>

                {/* Background glow */}
                <div style={{
                    position: "fixed", right: -200, bottom: -200, width: 600, height: 600,
                    background: "rgba(255,158,44,0.08)", borderRadius: "50%", filter: "blur(120px)",
                    pointerEvents: "none",
                }} />
            </main>
        </div>
    );
}
