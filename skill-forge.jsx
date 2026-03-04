import { useState, useEffect, useRef } from "react";

const PHASES = [
  { id: "goal", label: "Define Goal", icon: "◎" },
  { id: "scope", label: "Scope & Triggers", icon: "⊕" },
  { id: "io", label: "Inputs / Outputs", icon: "⇄" },
  { id: "steps", label: "Workflow Steps", icon: "▦" },
  { id: "resources", label: "Resources & Deps", icon: "◈" },
  { id: "generate", label: "Generate Skill", icon: "⚡" },
];

const AGENT_OPTIONS = [
  { id: "jonbaud", label: "Jonbaud (Orchestrator)", color: "#FF9E2C" },
  { id: "assistant", label: "Assistant Bot", color: "#FFB74D" },
  { id: "builder", label: "Builder Bot (Claude Code)", color: "#ff9100" },
  { id: "research", label: "Research Bot", color: "#e040fb" },
  { id: "social", label: "Social Media Bot", color: "#ff5252" },
  { id: "qa", label: "QA Bot", color: "#ffea00" },
  { id: "custom", label: "Custom Agent", color: "#8d8d8d" },
];

const RESOURCE_TYPES = [
  { id: "script", label: "Script", icon: "⌘" },
  { id: "reference", label: "Reference Doc", icon: "📄" },
  { id: "asset", label: "Asset / Template", icon: "◆" },
  { id: "api", label: "API Integration", icon: "⊞" },
  { id: "mcp", label: "MCP Server", icon: "⊙" },
];

function TagInput({ tags, setTags, placeholder }) {
  const [input, setInput] = useState("");
  const handleKey = (e) => {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      if (!tags.includes(input.trim())) setTags([...tags, input.trim()]);
      setInput("");
    }
    if (e.key === "Backspace" && !input && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", gap: 6, padding: "8px 12px",
      background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
      borderRadius: 8, minHeight: 42, alignItems: "center"
    }}>
      {tags.map((t, i) => (
        <span key={i} style={{
          background: "rgba(255,158,44,0.12)", color: "#FF9E2C", padding: "3px 10px",
          borderRadius: 20, fontSize: 13, display: "flex", alignItems: "center", gap: 6,
          border: "1px solid rgba(255,158,44,0.2)"
        }}>
          {t}
          <span onClick={() => setTags(tags.filter((_, j) => j !== i))}
            style={{ cursor: "pointer", opacity: 0.6, fontSize: 11 }}>✕</span>
        </span>
      ))}
      <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKey}
        placeholder={tags.length ? "" : placeholder}
        style={{
          background: "none", border: "none", color: "#e0e0e0", outline: "none",
          flex: 1, minWidth: 120, fontSize: 14, fontFamily: "'DM Mono', monospace"
        }} />
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      rows={rows}
      style={{
        width: "100%", background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
        borderRadius: 8, padding: "10px 14px", color: "#e0e0e0", fontSize: 14,
        fontFamily: "'DM Mono', monospace", resize: "vertical", outline: "none",
        boxSizing: "border-box", lineHeight: 1.6,
      }} />
  );
}

function Input({ value, onChange, placeholder, style = {} }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      style={{
        width: "100%", background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
        borderRadius: 8, padding: "10px 14px", color: "#e0e0e0", fontSize: 14,
        fontFamily: "'DM Mono', monospace", outline: "none", boxSizing: "border-box", ...style,
      }} />
  );
}

function Label({ children }) {
  return (
    <label style={{
      color: "#FF9E2C", fontSize: 12, fontWeight: 600, letterSpacing: 1.5,
      textTransform: "uppercase", marginBottom: 6, display: "block",
      fontFamily: "'DM Mono', monospace"
    }}>{children}</label>
  );
}

function PhaseGoal({ data, setData }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <Label>Skill Name</Label>
        <Input value={data.name || ""} onChange={(v) => setData({ ...data, name: v })}
          placeholder="e.g. youtube-trend-scraper" />
      </div>
      <div>
        <Label>What should this skill enable an agent to do?</Label>
        <TextArea value={data.goal || ""} onChange={(v) => setData({ ...data, goal: v })}
          placeholder="Describe the core capability in plain language..." rows={4} />
      </div>
      <div>
        <Label>Which OpenClaw agent(s) will use this skill?</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
          {AGENT_OPTIONS.map((a) => {
            const selected = (data.agents || []).includes(a.id);
            return (
              <button key={a.id} onClick={() => {
                const agents = data.agents || [];
                setData({ ...data, agents: selected ? agents.filter((x) => x !== a.id) : [...agents, a.id] });
              }}
                style={{
                  background: selected ? `${a.color}18` : "rgba(255,255,255,0.03)",
                  border: `1px solid ${selected ? a.color : "rgba(255,255,255,0.08)"}`,
                  color: selected ? a.color : "#777",
                  padding: "6px 14px", borderRadius: 20, cursor: "pointer",
                  fontSize: 13, fontFamily: "'DM Mono', monospace", transition: "all 0.2s",
                }}>
                {a.label}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <Label>Problem Context (optional)</Label>
        <TextArea value={data.context || ""} onChange={(v) => setData({ ...data, context: v })}
          placeholder="What pain point or workflow gap does this solve?" rows={3} />
      </div>
    </div>
  );
}

function PhaseScope({ data, setData }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <Label>Trigger Phrases — what would a user say?</Label>
        <TagInput tags={data.triggers || []} setTags={(v) => setData({ ...data, triggers: v })}
          placeholder="Type a phrase and press Enter..." />
        <p style={{ color: "#666", fontSize: 12, marginTop: 6, fontFamily: "'DM Mono', monospace" }}>
          Think about how users naturally ask for this — casual phrasing, abbreviations, edge cases
        </p>
      </div>
      <div>
        <Label>When should this skill NOT trigger?</Label>
        <TagInput tags={data.antiTriggers || []} setTags={(v) => setData({ ...data, antiTriggers: v })}
          placeholder="Near-miss scenarios to exclude..." />
      </div>
      <div>
        <Label>Skill Description (for triggering)</Label>
        <TextArea value={data.description || ""} onChange={(v) => setData({ ...data, description: v })}
          placeholder="Write a pushy description — include what the skill does AND specific contexts for when to use it..."
          rows={4} />
        <p style={{ color: "#666", fontSize: 12, marginTop: 6, fontFamily: "'DM Mono', monospace" }}>
          Tip: Be pushy. "Use this skill whenever..." helps Claude trigger it more reliably.
        </p>
      </div>
    </div>
  );
}

function PhaseIO({ data, setData }) {
  const addInput = () => setData({ ...data, inputs: [...(data.inputs || []), { name: "", type: "text", desc: "" }] });
  const addOutput = () => setData({ ...data, outputs: [...(data.outputs || []), { name: "", type: "file", desc: "" }] });
  const updateItem = (key, idx, field, val) => {
    const items = [...(data[key] || [])];
    items[idx] = { ...items[idx], [field]: val };
    setData({ ...data, [key]: items });
  };
  const removeItem = (key, idx) => {
    setData({ ...data, [key]: (data[key] || []).filter((_, i) => i !== idx) });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <Label>Inputs</Label>
          <button onClick={addInput} style={{
            background: "rgba(255,158,44,0.1)", border: "1px solid rgba(255,158,44,0.3)",
            color: "#FF9E2C", padding: "4px 12px", borderRadius: 6, cursor: "pointer",
            fontSize: 12, fontFamily: "'DM Mono', monospace"
          }}>+ Add Input</button>
        </div>
        {(data.inputs || []).map((inp, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr 100px 2fr 30px", gap: 8,
            marginBottom: 8, alignItems: "center"
          }}>
            <Input value={inp.name} onChange={(v) => updateItem("inputs", i, "name", v)} placeholder="Name" />
            <select value={inp.type} onChange={(e) => updateItem("inputs", i, "type", e.target.value)}
              style={{
                background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
                borderRadius: 8, padding: "10px 8px", color: "#e0e0e0", fontSize: 13,
                fontFamily: "'DM Mono', monospace", outline: "none"
              }}>
              <option value="text">text</option>
              <option value="file">file</option>
              <option value="url">url</option>
              <option value="json">json</option>
              <option value="image">image</option>
            </select>
            <Input value={inp.desc} onChange={(v) => updateItem("inputs", i, "desc", v)} placeholder="Description" />
            <button onClick={() => removeItem("inputs", i)} style={{
              background: "none", border: "none", color: "#ff5252", cursor: "pointer", fontSize: 16
            }}>✕</button>
          </div>
        ))}
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <Label>Outputs</Label>
          <button onClick={addOutput} style={{
            background: "rgba(255,183,77,0.1)", border: "1px solid rgba(255,183,77,0.3)",
            color: "#FFB74D", padding: "4px 12px", borderRadius: 6, cursor: "pointer",
            fontSize: 12, fontFamily: "'DM Mono', monospace"
          }}>+ Add Output</button>
        </div>
        {(data.outputs || []).map((out, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "1fr 100px 2fr 30px", gap: 8,
            marginBottom: 8, alignItems: "center"
          }}>
            <Input value={out.name} onChange={(v) => updateItem("outputs", i, "name", v)} placeholder="Name" />
            <select value={out.type} onChange={(e) => updateItem("outputs", i, "type", e.target.value)}
              style={{
                background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
                borderRadius: 8, padding: "10px 8px", color: "#e0e0e0", fontSize: 13,
                fontFamily: "'DM Mono', monospace", outline: "none"
              }}>
              <option value="file">file</option>
              <option value="text">text</option>
              <option value="json">json</option>
              <option value="message">message</option>
              <option value="api_call">api call</option>
            </select>
            <Input value={out.desc} onChange={(v) => updateItem("outputs", i, "desc", v)} placeholder="Description" />
            <button onClick={() => removeItem("outputs", i)} style={{
              background: "none", border: "none", color: "#ff5252", cursor: "pointer", fontSize: 16
            }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhaseSteps({ data, setData }) {
  const steps = data.steps || [];
  const addStep = () => setData({ ...data, steps: [...steps, { action: "", details: "", tool: "" }] });
  const updateStep = (idx, field, val) => {
    const s = [...steps]; s[idx] = { ...s[idx], [field]: val }; setData({ ...data, steps: s });
  };
  const removeStep = (idx) => setData({ ...data, steps: steps.filter((_, i) => i !== idx) });
  const moveStep = (idx, dir) => {
    const s = [...steps]; const ni = idx + dir;
    if (ni < 0 || ni >= s.length) return;
    [s[idx], s[ni]] = [s[ni], s[idx]]; setData({ ...data, steps: s });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Label>Workflow Steps</Label>
        <button onClick={addStep} style={{
          background: "rgba(255,158,44,0.1)", border: "1px solid rgba(255,158,44,0.3)",
          color: "#FF9E2C", padding: "4px 12px", borderRadius: 6, cursor: "pointer",
          fontSize: 12, fontFamily: "'DM Mono', monospace"
        }}>+ Add Step</button>
      </div>
      {steps.map((step, i) => (
        <div key={i} style={{
          background: "rgba(255,158,44,0.03)", border: "1px solid rgba(255,158,44,0.1)",
          borderRadius: 10, padding: 16, position: "relative",
        }}>
          <div style={{
            position: "absolute", top: 12, left: -28, width: 22, height: 22,
            background: "#0a1628", border: "1px solid rgba(255,158,44,0.4)",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            color: "#FF9E2C", fontSize: 11, fontWeight: 700, fontFamily: "'DM Mono', monospace"
          }}>{i + 1}</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <Input value={step.action} onChange={(v) => updateStep(i, "action", v)}
              placeholder="Action — e.g. Fetch trending videos from YouTube API"
              style={{ flex: 2 }} />
            <Input value={step.tool} onChange={(v) => updateStep(i, "tool", v)}
              placeholder="Tool / API" style={{ flex: 1 }} />
          </div>
          <TextArea value={step.details} onChange={(v) => updateStep(i, "details", v)}
            placeholder="Details, edge cases, error handling..." rows={2} />
          <div style={{ display: "flex", gap: 6, marginTop: 8, justifyContent: "flex-end" }}>
            <button onClick={() => moveStep(i, -1)} disabled={i === 0}
              style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#666", padding: "2px 8px", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>↑</button>
            <button onClick={() => moveStep(i, 1)} disabled={i === steps.length - 1}
              style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#666", padding: "2px 8px", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>↓</button>
            <button onClick={() => removeStep(i)}
              style={{ background: "none", border: "1px solid rgba(255,80,80,0.2)", color: "#ff5252", padding: "2px 8px", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>Remove</button>
          </div>
        </div>
      ))}
      {steps.length === 0 && (
        <div style={{ color: "#555", fontStyle: "italic", fontSize: 14, textAlign: "center", padding: 30, fontFamily: "'DM Mono', monospace" }}>
          Break the skill down into sequential steps the agent should follow.
        </div>
      )}
    </div>
  );
}

function PhaseResources({ data, setData }) {
  const resources = data.resources || [];
  const addResource = (type) => setData({ ...data, resources: [...resources, { type, name: "", path: "", notes: "" }] });
  const updateResource = (idx, field, val) => {
    const r = [...resources]; r[idx] = { ...r[idx], [field]: val }; setData({ ...data, resources: r });
  };
  const removeResource = (idx) => setData({ ...data, resources: resources.filter((_, i) => i !== idx) });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <Label>Add Resources</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
          {RESOURCE_TYPES.map((rt) => (
            <button key={rt.id} onClick={() => addResource(rt.id)} style={{
              background: "rgba(255,158,44,0.06)", border: "1px solid rgba(255,158,44,0.15)",
              color: "#aaa", padding: "6px 14px", borderRadius: 8, cursor: "pointer",
              fontSize: 13, fontFamily: "'DM Mono', monospace", transition: "all 0.2s",
            }}>
              {rt.icon} {rt.label}
            </button>
          ))}
        </div>
      </div>

      {resources.map((res, i) => {
        const rt = RESOURCE_TYPES.find((t) => t.id === res.type) || RESOURCE_TYPES[0];
        return (
          <div key={i} style={{
            background: "rgba(255,158,44,0.03)", border: "1px solid rgba(255,158,44,0.1)",
            borderRadius: 10, padding: 14,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, alignItems: "center" }}>
              <span style={{ color: "#FF9E2C", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
                {rt.icon} {rt.label}
              </span>
              <button onClick={() => removeResource(i)} style={{
                background: "none", border: "none", color: "#ff5252", cursor: "pointer", fontSize: 14
              }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
              <Input value={res.name} onChange={(v) => updateResource(i, "name", v)} placeholder="Name" />
              <Input value={res.path} onChange={(v) => updateResource(i, "path", v)} placeholder="Path or URL" />
            </div>
            <TextArea value={res.notes} onChange={(v) => updateResource(i, "notes", v)}
              placeholder="What is this for? When should the agent use it?" rows={2} />
          </div>
        );
      })}

      <div>
        <Label>Dependencies / Compatibility Notes</Label>
        <TextArea value={data.dependencies || ""} onChange={(v) => setData({ ...data, dependencies: v })}
          placeholder="e.g. Requires YouTube Data API key, Python 3.10+, Groq API access..."
          rows={3} />
      </div>
    </div>
  );
}

function generateSkillMd(data) {
  const agentNames = (data.agents || []).map((id) => AGENT_OPTIONS.find((a) => a.id === id)?.label || id).join(", ");
  const name = data.name || "untitled-skill";
  const desc = data.description || data.goal || "No description provided.";

  let md = `---\nname: ${name}\ndescription: ${desc}\n---\n\n`;
  md += `# ${name.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}\n\n`;

  if (data.goal) {
    md += `## Purpose\n\n${data.goal}\n\n`;
  }

  if (agentNames) {
    md += `**Target Agents:** ${agentNames}\n\n`;
  }

  if (data.context) {
    md += `**Context:** ${data.context}\n\n`;
  }

  // Inputs/Outputs
  const inputs = data.inputs?.filter((x) => x.name) || [];
  const outputs = data.outputs?.filter((x) => x.name) || [];
  if (inputs.length || outputs.length) {
    md += `## Inputs & Outputs\n\n`;
    if (inputs.length) {
      md += `### Inputs\n`;
      inputs.forEach((inp) => {
        md += `- **${inp.name}** (${inp.type}): ${inp.desc || "—"}\n`;
      });
      md += "\n";
    }
    if (outputs.length) {
      md += `### Outputs\n`;
      outputs.forEach((out) => {
        md += `- **${out.name}** (${out.type}): ${out.desc || "—"}\n`;
      });
      md += "\n";
    }
  }

  // Workflow
  const steps = data.steps?.filter((s) => s.action) || [];
  if (steps.length) {
    md += `## Workflow\n\n`;
    steps.forEach((step, i) => {
      md += `### Step ${i + 1}: ${step.action}\n`;
      if (step.tool) md += `**Tool/API:** ${step.tool}\n`;
      if (step.details) md += `\n${step.details}\n`;
      md += "\n";
    });
  }

  // Resources
  const resources = data.resources?.filter((r) => r.name) || [];
  if (resources.length) {
    md += `## Bundled Resources\n\n`;
    md += "```\n";
    md += `${name}/\n├── SKILL.md\n`;
    const grouped = {};
    resources.forEach((r) => {
      const dir = r.type === "script" ? "scripts" : r.type === "reference" ? "references" : r.type === "asset" ? "assets" : "resources";
      if (!grouped[dir]) grouped[dir] = [];
      grouped[dir].push(r);
    });
    Object.entries(grouped).forEach(([dir, items]) => {
      md += `└── ${dir}/\n`;
      items.forEach((item, i) => {
        md += `    ${i === items.length - 1 ? "└" : "├"}── ${item.name}${item.path ? ` (${item.path})` : ""}\n`;
      });
    });
    md += "```\n\n";
    resources.forEach((r) => {
      if (r.notes) md += `- **${r.name}**: ${r.notes}\n`;
    });
    md += "\n";
  }

  // Dependencies
  if (data.dependencies) {
    md += `## Dependencies\n\n${data.dependencies}\n\n`;
  }

  // Triggers guide
  if ((data.triggers || []).length || (data.antiTriggers || []).length) {
    md += `## Triggering Guide\n\n`;
    if ((data.triggers || []).length) {
      md += `**Should trigger for:** ${data.triggers.join("; ")}\n\n`;
    }
    if ((data.antiTriggers || []).length) {
      md += `**Should NOT trigger for:** ${data.antiTriggers.join("; ")}\n\n`;
    }
  }

  return md;
}

function generateFolderStructure(data) {
  const name = data.name || "untitled-skill";
  let tree = `${name}/\n├── SKILL.md\n`;
  const resources = data.resources?.filter((r) => r.name) || [];
  if (resources.length) {
    const grouped = {};
    resources.forEach((r) => {
      const dir = r.type === "script" ? "scripts" : r.type === "reference" ? "references" : r.type === "asset" ? "assets" : "resources";
      if (!grouped[dir]) grouped[dir] = [];
      grouped[dir].push(r);
    });
    const dirs = Object.entries(grouped);
    dirs.forEach(([dir, items], di) => {
      const isLast = di === dirs.length - 1;
      tree += `${isLast ? "└" : "├"}── ${dir}/\n`;
      items.forEach((item, i) => {
        tree += `${isLast ? " " : "│"}   ${i === items.length - 1 ? "└" : "├"}── ${item.name}\n`;
      });
    });
  }
  return tree;
}

function BlueprintSection({ icon, title, color, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: `${color}06`, border: `1px solid ${color}20`,
      borderRadius: 12, overflow: "hidden", transition: "all 0.3s",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "14px 18px", display: "flex", alignItems: "center", gap: 12,
        textAlign: "left",
      }}>
        <span style={{ fontSize: 18, opacity: 0.8 }}>{icon}</span>
        <span style={{
          color, fontSize: 13, fontWeight: 600, letterSpacing: 1.2,
          textTransform: "uppercase", fontFamily: "'DM Mono', monospace", flex: 1,
        }}>{title}</span>
        <span style={{
          color: "#555", fontSize: 12, transition: "transform 0.2s",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>▼</span>
      </button>
      {open && (
        <div style={{ padding: "0 18px 16px 18px" }}>
          {children}
        </div>
      )}
    </div>
  );
}

function BlueprintText({ children }) {
  return (
    <p style={{
      color: "#c8ccd0", fontSize: 14, lineHeight: 1.75,
      fontFamily: "'DM Mono', monospace", margin: "0 0 6px 0",
    }}>{children}</p>
  );
}

function PhaseGenerate({ data }) {
  const [activeView, setActiveView] = useState("blueprint");
  const md = generateSkillMd(data);
  const tree = generateFolderStructure(data);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const agentNames = (data.agents || []).map((id) => {
    const a = AGENT_OPTIONS.find((x) => x.id === id);
    return a ? a.label : id;
  });
  const inputs = (data.inputs || []).filter((x) => x.name);
  const outputs = (data.outputs || []).filter((x) => x.name);
  const steps = (data.steps || []).filter((s) => s.action);
  const resources = (data.resources || []).filter((r) => r.name);
  const triggers = data.triggers || [];
  const antiTriggers = data.antiTriggers || [];

  const checks = [
    { label: "Skill name", ok: !!data.name },
    { label: "Goal defined", ok: !!data.goal },
    { label: "Agent(s) assigned", ok: agentNames.length > 0 },
    { label: "Trigger description", ok: !!data.description },
    { label: "Trigger phrases", ok: triggers.length > 0 },
    { label: "Inputs defined", ok: inputs.length > 0 },
    { label: "Outputs defined", ok: outputs.length > 0 },
    { label: "Workflow steps", ok: steps.length > 0 },
  ];
  const score = checks.filter((c) => c.ok).length;
  const total = checks.length;
  const pct = Math.round((score / total) * 100);

  const viewTabs = [
    { id: "blueprint", label: "Skill Blueprint" },
    { id: "skillmd", label: "SKILL.md" },
    { id: "structure", label: "Folder Structure" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Readiness bar */}
      <div style={{
        background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.12)",
        borderRadius: 10, padding: 16,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{
            color: "#FF9E2C", fontSize: 12, fontWeight: 600, letterSpacing: 1.2,
            textTransform: "uppercase", fontFamily: "'DM Mono', monospace",
          }}>Skill Readiness</span>
          <span style={{
            color: pct === 100 ? "#FFB74D" : pct >= 60 ? "#ffea00" : "#ff5252",
            fontSize: 14, fontWeight: 700, fontFamily: "'DM Mono', monospace",
          }}>{score}/{total} — {pct}%</span>
        </div>
        <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, marginBottom: 12 }}>
          <div style={{
            height: "100%", borderRadius: 2, transition: "width 0.5s",
            width: `${pct}%`,
            background: pct === 100 ? "linear-gradient(90deg, #FF9E2C, #FFB74D)" :
              pct >= 60 ? "linear-gradient(90deg, #FF9E2C, #ffea00)" :
                "linear-gradient(90deg, #ff5252, #ff9100)",
          }} />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
          {checks.map((c, i) => (
            <span key={i} style={{
              fontSize: 12, fontFamily: "'DM Mono', monospace",
              color: c.ok ? "#FFB74D" : "#555",
            }}>
              {c.ok ? "✓" : "○"} {c.label}
            </span>
          ))}
        </div>
      </div>

      {/* View tabs */}
      <div style={{ display: "flex", gap: 6, borderBottom: "1px solid rgba(255,158,44,0.1)", paddingBottom: 0 }}>
        {viewTabs.map((tab) => {
          const active = activeView === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveView(tab.id)} style={{
              background: active ? "rgba(255,158,44,0.08)" : "transparent",
              border: "1px solid transparent",
              borderBottom: active ? "2px solid #FF9E2C" : "2px solid transparent",
              color: active ? "#FF9E2C" : "#556",
              padding: "8px 18px", cursor: "pointer", fontSize: 13,
              fontFamily: "'DM Mono', monospace", transition: "all 0.2s",
              borderRadius: "6px 6px 0 0",
            }}>{tab.label}</button>
          );
        })}
      </div>

      {/* ===================== BLUEPRINT VIEW ===================== */}
      {activeView === "blueprint" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          {/* What This Skill Does */}
          <BlueprintSection icon="◎" title="What This Skill Does" color="#FF9E2C">
            <BlueprintText>
              {data.goal || <span style={{ color: "#555", fontStyle: "italic" }}>No goal defined yet. Go back to Step 1.</span>}
            </BlueprintText>
            {data.context && (
              <div style={{
                marginTop: 10, padding: "10px 14px",
                background: "rgba(255,158,44,0.04)", borderRadius: 8,
                borderLeft: "3px solid rgba(255,158,44,0.3)",
              }}>
                <span style={{ color: "#FF9E2C", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 4 }}>WHY IT MATTERS</span>
                <BlueprintText>{data.context}</BlueprintText>
              </div>
            )}
          </BlueprintSection>

          {/* Who Uses It */}
          <BlueprintSection icon="⊕" title="Who Uses This Skill" color="#FFB74D">
            {(data.agents || []).length > 0 ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(data.agents || []).map((id) => {
                  const a = AGENT_OPTIONS.find((x) => x.id === id);
                  if (!a) return null;
                  return (
                    <span key={id} style={{
                      background: `${a.color}15`, border: `1px solid ${a.color}40`,
                      color: a.color, padding: "5px 14px", borderRadius: 20,
                      fontSize: 13, fontFamily: "'DM Mono', monospace",
                    }}>{a.label}</span>
                  );
                })}
              </div>
            ) : (
              <BlueprintText><span style={{ color: "#555", fontStyle: "italic" }}>No agents assigned yet.</span></BlueprintText>
            )}
          </BlueprintSection>

          {/* When It Activates */}
          <BlueprintSection icon="⚡" title="When It Activates" color="#ffea00">
            {data.description && (
              <div style={{
                padding: "12px 16px", marginBottom: 12,
                background: "rgba(255,234,0,0.04)", borderRadius: 8,
                border: "1px solid rgba(255,234,0,0.12)",
              }}>
                <span style={{ color: "#ffea00", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 6 }}>TRIGGER DESCRIPTION</span>
                <BlueprintText>{data.description}</BlueprintText>
              </div>
            )}
            {triggers.length > 0 && (
              <div style={{ marginBottom: 10 }}>
                <span style={{ color: "#FFB74D", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 8 }}>SHOULD TRIGGER WHEN SOMEONE SAYS:</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {triggers.map((t, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "6px 12px", background: "rgba(255,183,77,0.04)",
                      borderRadius: 6, borderLeft: "3px solid rgba(255,183,77,0.3)",
                    }}>
                      <span style={{ color: "#FFB74D", fontSize: 12 }}>→</span>
                      <span style={{ color: "#c8ccd0", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>"{t}"</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {antiTriggers.length > 0 && (
              <div>
                <span style={{ color: "#ff5252", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 8 }}>SHOULD NOT TRIGGER FOR:</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {antiTriggers.map((t, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "6px 12px", background: "rgba(255,82,82,0.04)",
                      borderRadius: 6, borderLeft: "3px solid rgba(255,82,82,0.2)",
                    }}>
                      <span style={{ color: "#ff5252", fontSize: 12 }}>✕</span>
                      <span style={{ color: "#999", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>"{t}"</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {!data.description && triggers.length === 0 && (
              <BlueprintText><span style={{ color: "#555", fontStyle: "italic" }}>No trigger info defined. Go back to Step 2.</span></BlueprintText>
            )}
          </BlueprintSection>

          {/* What Goes In / Comes Out */}
          {(inputs.length > 0 || outputs.length > 0) && (
            <BlueprintSection icon="⇄" title="What Goes In and Comes Out" color="#e040fb">
              {inputs.length > 0 && (
                <div style={{ marginBottom: outputs.length > 0 ? 16 : 0 }}>
                  <span style={{ color: "#e040fb", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 8 }}>INPUTS</span>
                  {inputs.map((inp, i) => (
                    <div key={i} style={{
                      display: "flex", gap: 10, marginBottom: 6, alignItems: "baseline",
                    }}>
                      <span style={{
                        color: "#e040fb", fontSize: 11, padding: "2px 8px",
                        background: "rgba(224,64,251,0.1)", borderRadius: 4,
                        fontFamily: "'DM Mono', monospace", flexShrink: 0,
                      }}>{inp.type}</span>
                      <span style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{inp.name}</span>
                      {inp.desc && <span style={{ color: "#888", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>— {inp.desc}</span>}
                    </div>
                  ))}
                </div>
              )}
              {outputs.length > 0 && (
                <div>
                  <span style={{ color: "#FFB74D", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 8 }}>OUTPUTS</span>
                  {outputs.map((out, i) => (
                    <div key={i} style={{
                      display: "flex", gap: 10, marginBottom: 6, alignItems: "baseline",
                    }}>
                      <span style={{
                        color: "#FFB74D", fontSize: 11, padding: "2px 8px",
                        background: "rgba(255,183,77,0.1)", borderRadius: 4,
                        fontFamily: "'DM Mono', monospace", flexShrink: 0,
                      }}>{out.type}</span>
                      <span style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{out.name}</span>
                      {out.desc && <span style={{ color: "#888", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>— {out.desc}</span>}
                    </div>
                  ))}
                </div>
              )}
            </BlueprintSection>
          )}

          {/* How It Works */}
          {steps.length > 0 && (
            <BlueprintSection icon="▦" title="How It Works — Step by Step" color="#ff9100">
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {steps.map((step, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 14, paddingBottom: i < steps.length - 1 ? 16 : 0,
                    marginBottom: i < steps.length - 1 ? 16 : 0,
                    borderBottom: i < steps.length - 1 ? "1px solid rgba(255,145,0,0.08)" : "none",
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                      background: "rgba(255,145,0,0.1)", border: "1px solid rgba(255,145,0,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#ff9100", fontSize: 12, fontWeight: 700, fontFamily: "'DM Mono', monospace",
                    }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        color: "#e0e0e0", fontSize: 15, fontWeight: 600,
                        fontFamily: "'DM Mono', monospace", marginBottom: 4,
                      }}>{step.action}</div>
                      {step.tool && (
                        <span style={{
                          color: "#ff9100", fontSize: 11, padding: "2px 8px",
                          background: "rgba(255,145,0,0.08)", borderRadius: 4,
                          fontFamily: "'DM Mono', monospace", display: "inline-block", marginBottom: 6,
                        }}>uses: {step.tool}</span>
                      )}
                      {step.details && (
                        <BlueprintText>{step.details}</BlueprintText>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </BlueprintSection>
          )}

          {/* What It Needs */}
          {(resources.length > 0 || data.dependencies) && (
            <BlueprintSection icon="◈" title="What It Needs" color="#8d8d8d">
              {resources.length > 0 && (
                <div style={{ marginBottom: data.dependencies ? 14 : 0 }}>
                  {resources.map((r, i) => {
                    const rt = RESOURCE_TYPES.find((t) => t.id === r.type) || RESOURCE_TYPES[0];
                    return (
                      <div key={i} style={{
                        display: "flex", gap: 10, marginBottom: 8, alignItems: "baseline",
                      }}>
                        <span style={{ fontSize: 14 }}>{rt.icon}</span>
                        <span style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{r.name}</span>
                        <span style={{ color: "#666", fontSize: 12, fontFamily: "'DM Mono', monospace" }}>({rt.label})</span>
                        {r.notes && <span style={{ color: "#888", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>— {r.notes}</span>}
                      </div>
                    );
                  })}
                </div>
              )}
              {data.dependencies && (
                <div style={{
                  padding: "10px 14px", background: "rgba(255,255,255,0.02)",
                  borderRadius: 8, borderLeft: "3px solid rgba(141,141,141,0.3)",
                }}>
                  <span style={{ color: "#8d8d8d", fontSize: 11, fontWeight: 600, letterSpacing: 1, display: "block", marginBottom: 4 }}>DEPENDENCIES</span>
                  <BlueprintText>{data.dependencies}</BlueprintText>
                </div>
              )}
            </BlueprintSection>
          )}

          {/* Next Steps */}
          <BlueprintSection icon="→" title="What To Do Next" color="#FFB74D" defaultOpen={true}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { n: "1", text: "Review this blueprint. Does it capture the full picture? Go back and edit any phase if something's off.", color: "#FF9E2C" },
                { n: "2", text: "Switch to the \"SKILL.md\" tab to grab the generated starter file. Copy or download it.", color: "#FF9E2C" },
                { n: "3", text: "Create the folder structure from the \"Folder Structure\" tab and drop in your resources.", color: "#FFB74D" },
                { n: "4", text: "Write 2–3 realistic test prompts — things a real user would say — and run them against the skill to verify triggering.", color: "#FFB74D" },
                { n: "5", text: "Iterate. Refine the description, flesh out edge cases in the workflow, and add bundled scripts for any repeated work.", color: "#ffea00" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{
                    color: item.color, fontSize: 13, fontWeight: 700,
                    fontFamily: "'DM Mono', monospace", flexShrink: 0, width: 20, textAlign: "right",
                  }}>{item.n}.</span>
                  <BlueprintText>{item.text}</BlueprintText>
                </div>
              ))}
            </div>
          </BlueprintSection>
        </div>
      )}

      {/* ===================== SKILL.MD VIEW ===================== */}
      {activeView === "skillmd" && (
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button onClick={handleCopy} style={{
              background: "rgba(255,158,44,0.12)", border: "1px solid rgba(255,158,44,0.3)",
              color: "#FF9E2C", padding: "6px 16px", borderRadius: 6, cursor: "pointer",
              fontSize: 12, fontFamily: "'DM Mono', monospace",
            }}>{copied ? "✓ Copied!" : "Copy to Clipboard"}</button>
            <button onClick={() => {
              const blob = new Blob([md], { type: "text/markdown" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url; a.download = `${data.name || "skill"}-SKILL.md`;
              a.click(); URL.revokeObjectURL(url);
            }} style={{
              background: "rgba(255,183,77,0.12)", border: "1px solid rgba(255,183,77,0.3)",
              color: "#FFB74D", padding: "6px 16px", borderRadius: 6, cursor: "pointer",
              fontSize: 12, fontFamily: "'DM Mono', monospace",
            }}>⬇ Download SKILL.md</button>
          </div>
          <pre style={{
            background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,158,44,0.1)",
            borderRadius: 10, padding: 20, color: "#c8ccd0", fontSize: 13,
            fontFamily: "'DM Mono', monospace", whiteSpace: "pre-wrap", lineHeight: 1.6,
            maxHeight: 600, overflow: "auto", margin: 0,
          }}>{md}</pre>
        </div>
      )}

      {/* ===================== FOLDER STRUCTURE VIEW ===================== */}
      {activeView === "structure" && (
        <div>
          <div style={{
            background: "rgba(255,158,44,0.04)", border: "1px solid rgba(255,158,44,0.15)",
            borderRadius: 10, padding: 20,
          }}>
            <pre style={{
              color: "#FFB74D", fontSize: 14, fontFamily: "'DM Mono', monospace",
              margin: 0, whiteSpace: "pre", lineHeight: 1.8,
            }}>{tree}</pre>
          </div>
          <div style={{
            marginTop: 14, padding: "12px 16px",
            background: "rgba(255,255,255,0.02)", borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <BlueprintText>
              Create this folder structure in your skills directory. The <span style={{ color: "#FF9E2C" }}>SKILL.md</span> is the
              only required file — everything else is optional but recommended for complex skills. Scripts go in <span style={{ color: "#ff9100" }}>scripts/</span>,
              documentation in <span style={{ color: "#e040fb" }}>references/</span>, and templates or static files in <span style={{ color: "#FFB74D" }}>assets/</span>.
            </BlueprintText>
          </div>
        </div>
      )}
    </div>
  );
}

function ProgressBar({ phase, phases }) {
  const idx = phases.findIndex((p) => p.id === phase);
  const pct = ((idx + 1) / phases.length) * 100;
  return (
    <div style={{ position: "relative", height: 3, background: "rgba(255,158,44,0.08)", borderRadius: 2 }}>
      <div style={{
        height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #FF9E2C, #FFB74D)",
        borderRadius: 2, transition: "width 0.5s ease",
      }} />
    </div>
  );
}

export default function SkillForge() {
  const [phase, setPhase] = useState("goal");
  const [data, setData] = useState({
    name: "", goal: "", agents: [], context: "",
    triggers: [], antiTriggers: [], description: "",
    inputs: [], outputs: [],
    steps: [],
    resources: [], dependencies: "",
  });

  const currentIdx = PHASES.findIndex((p) => p.id === phase);
  const canNext = currentIdx < PHASES.length - 1;
  const canPrev = currentIdx > 0;

  const phaseContent = {
    goal: <PhaseGoal data={data} setData={setData} />,
    scope: <PhaseScope data={data} setData={setData} />,
    io: <PhaseIO data={data} setData={setData} />,
    steps: <PhaseSteps data={data} setData={setData} />,
    resources: <PhaseResources data={data} setData={setData} />,
    generate: <PhaseGenerate data={data} />,
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#060d1a",
      fontFamily: "'DM Mono', monospace", color: "#e0e0e0",
      display: "flex", flexDirection: "column",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        padding: "20px 30px", borderBottom: "1px solid rgba(255,158,44,0.1)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(255,158,44,0.02)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src="/images/Gemini_Generated_Image_tko2n2tko2n2tko2.jpg" alt="Skill Forge"
            style={{
              width: 48, height: 48, borderRadius: 8, objectFit: "cover",
              border: "1px solid rgba(255,158,44,0.4)",
            }} />
          <div>
            <div style={{
              fontSize: 18, fontWeight: 700, letterSpacing: 2,
              background: "linear-gradient(90deg, #FF9E2C, #FFB74D)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              fontFamily: "'Space Grotesk', sans-serif",
            }}>OPENCLAW SKILL FORGE</div>
            <div style={{ fontSize: 11, color: "#556", letterSpacing: 1.5, marginTop: 2 }}>
              GOAL → SKILL.md GENERATOR
            </div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "#445", letterSpacing: 1 }}>
          {PHASES[currentIdx].icon} {PHASES[currentIdx].label.toUpperCase()}
        </div>
      </div>

      <ProgressBar phase={phase} phases={PHASES} />

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar nav */}
        <div style={{
          width: 220, borderRight: "1px solid rgba(255,158,44,0.08)",
          padding: "20px 0", display: "flex", flexDirection: "column", gap: 2,
          background: "rgba(0,0,0,0.2)",
        }}>
          {PHASES.map((p, i) => {
            const isActive = p.id === phase;
            const isPast = i < currentIdx;
            return (
              <button key={p.id} onClick={() => setPhase(p.id)}
                style={{
                  background: isActive ? "rgba(255,158,44,0.08)" : "transparent",
                  border: "none", borderLeft: `3px solid ${isActive ? "#FF9E2C" : "transparent"}`,
                  color: isActive ? "#FF9E2C" : isPast ? "#FFB74D" : "#556",
                  padding: "12px 20px", cursor: "pointer", textAlign: "left",
                  fontSize: 13, fontFamily: "'DM Mono', monospace",
                  display: "flex", alignItems: "center", gap: 10,
                  transition: "all 0.2s",
                }}>
                <span style={{ fontSize: 16, opacity: isActive ? 1 : 0.6 }}>{p.icon}</span>
                <span>{p.label}</span>
                {isPast && <span style={{ marginLeft: "auto", fontSize: 10, color: "#FFB74D" }}>✓</span>}
              </button>
            );
          })}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "30px 40px", maxWidth: 800, overflow: "auto" }}>
          <h2 style={{
            fontSize: 22, fontWeight: 300, color: "#e0e0e0", marginBottom: 6,
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            {PHASES[currentIdx].icon} {PHASES[currentIdx].label}
          </h2>
          <p style={{ color: "#556", fontSize: 13, marginBottom: 24, lineHeight: 1.5 }}>
            {phase === "goal" && "Start with the big picture — what does this skill do, and who uses it?"}
            {phase === "scope" && "Define when the skill should trigger and craft its description for reliable activation."}
            {phase === "io" && "Specify what goes in and what comes out — files, text, API payloads, etc."}
            {phase === "steps" && "Break the skill into a step-by-step workflow the agent will follow."}
            {phase === "resources" && "Add scripts, references, templates, and external dependencies."}
            {phase === "generate" && "Your starter skill is ready. Review, copy, and start iterating."}
          </p>

          <div style={{ paddingLeft: phase === "steps" ? 30 : 0 }}>
            {phaseContent[phase]}
          </div>

          {/* Navigation */}
          <div style={{
            display: "flex", justifyContent: "space-between", marginTop: 30,
            paddingTop: 20, borderTop: "1px solid rgba(255,158,44,0.08)",
          }}>
            <button onClick={() => canPrev && setPhase(PHASES[currentIdx - 1].id)} disabled={!canPrev}
              style={{
                background: "transparent", border: "1px solid rgba(255,158,44,0.2)",
                color: canPrev ? "#FF9E2C" : "#333", padding: "8px 20px", borderRadius: 6,
                cursor: canPrev ? "pointer" : "default", fontSize: 13,
                fontFamily: "'DM Mono', monospace",
              }}>← Back</button>
            {canNext ? (
              <button onClick={() => setPhase(PHASES[currentIdx + 1].id)}
                style={{
                  background: "linear-gradient(90deg, rgba(255,158,44,0.15), rgba(255,183,77,0.15))",
                  border: "1px solid rgba(255,158,44,0.3)",
                  color: "#FF9E2C", padding: "8px 24px", borderRadius: 6,
                  cursor: "pointer", fontSize: 13, fontFamily: "'DM Mono', monospace",
                }}>Next →</button>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => {
                  const md = generateSkillMd(data);
                  navigator.clipboard.writeText(md);
                }}
                  style={{
                    background: "rgba(255,158,44,0.12)", border: "1px solid rgba(255,158,44,0.3)",
                    color: "#FF9E2C", padding: "8px 20px", borderRadius: 6,
                    cursor: "pointer", fontSize: 13, fontFamily: "'DM Mono', monospace",
                  }}>Copy SKILL.md</button>
                <button onClick={() => {
                  const md = generateSkillMd(data);
                  const blob = new Blob([md], { type: "text/markdown" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url; a.download = `${data.name || "skill"}-SKILL.md`;
                  a.click(); URL.revokeObjectURL(url);
                }}
                  style={{
                    background: "linear-gradient(90deg, #FF9E2C33, #FFB74D33)",
                    border: "1px solid #FFB74D",
                    color: "#FFB74D", padding: "8px 24px", borderRadius: 6,
                    cursor: "pointer", fontSize: 13, fontFamily: "'DM Mono', monospace",
                    fontWeight: 600,
                  }}>⬇ Download SKILL.md</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
