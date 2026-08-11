import { useEffect, useMemo, useRef, useState } from "react";
import "./styles/CommandPalette.css";
import { smoother } from "./Navbar";
import { toggleTheme } from "../utils/theme";

type PaletteItem = {
  id: string;
  label: string;
  group: string;
  hint?: string;
  run: () => void;
};

const scrollToSection = (selector: string) => {
  const target = document.querySelector(selector);
  if (target) {
    if (smoother && typeof smoother.scrollTo === "function") {
      try {
        if (typeof smoother.paused === "function" && smoother.paused()) {
          smoother.paused(false);
        }
        smoother.scrollTo(target, true, "top 80px");
      } catch {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
};

const buildItems = (): PaletteItem[] => [
  {
    id: "landing",
    label: "Go to Home",
    group: "Navigate",
    run: () => scrollToSection("#landingDiv"),
  },
  { id: "about", label: "Go to About", group: "Navigate", run: () => scrollToSection("#about") },
  { id: "skills", label: "Go to Skills", group: "Navigate", run: () => scrollToSection("#skills") },
  { id: "work", label: "Go to Work", group: "Navigate", run: () => scrollToSection("#work") },
  { id: "career", label: "Go to Career", group: "Navigate", run: () => scrollToSection("#career") },
  { id: "github", label: "Go to GitHub", group: "Navigate", run: () => scrollToSection("#github") },
  { id: "contact", label: "Go to Contact", group: "Navigate", run: () => scrollToSection("#contact") },
  { id: "theme", label: "Toggle dark / light theme", group: "Actions", hint: "Switch color scheme", run: () => toggleTheme() },
  {
    id: "resume",
    label: "Download resume",
    group: "Actions",
    hint: "PDF",
    run: () => window.open("/resume.pdf", "_blank"),
  },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo(() => buildItems(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.label} ${i.group}`.toLowerCase().includes(q)
    );
  }, [query, items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  if (!open) return null;

  const runItem = (item: PaletteItem) => {
    item.run();
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[selected];
      if (item) runItem(item);
    }
  };

  let lastGroup = "";

  return (
    <div
      className="palette-overlay"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        data-cursor="disable"
      >
        <div className="palette-input-wrap">
          <span className="palette-search-icon">Search</span>
          <input
            ref={inputRef}
            className="palette-input"
            value={query}
            placeholder="Type a command or section, e.g. work…"
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
          />
          <span className="palette-kbd">ESC</span>
        </div>
        <div className="palette-list">
          {filtered.length === 0 && (
            <p className="palette-empty">No results for "{query}"</p>
          )}
          {filtered.map((item, index) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <div key={item.id}>
                {showGroup && <div className="palette-group">{item.group}</div>}
                <button
                  className={`palette-item ${index === selected ? "palette-item-active" : ""}`}
                  onMouseEnter={() => setSelected(index)}
                  onClick={() => runItem(item)}
                >
                  <span>{item.label}</span>
                  {item.hint && <span className="palette-hint">{item.hint}</span>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;