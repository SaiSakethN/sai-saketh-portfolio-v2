// Native-dialog adaptation of Origin UI Command on 21st.dev; no cmdk dependency.
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import "./QuickJump.css";

const pages = [
  { id: "home", name: "Home", keywords: "hero resume download" },
  { id: "about", name: "About", keywords: "profile biography" },
  { id: "experience", name: "Experience", keywords: "work career Databricks Informative Web Solutions Vivma" },
  { id: "projects", name: "Projects", keywords: "case studies UrbanLake KnowDoc AI CareFlow AI CollabDocs Diamonds" },
  { id: "skills", name: "Skills", keywords: "toolkit technologies python sql" },
  { id: "education", name: "Education", keywords: "university FAU certifications" },
  { id: "contact", name: "Contact", keywords: "email social links" },
];

export default function QuickJump() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  const destination = useRef<string | null>(null);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(0);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = pages.filter((page) => terms.every((term) => (page.name + " " + page.keywords).toLowerCase().includes(term)));
  const current = matches[selection];

  function open() {
    if (!dialog.current || dialog.current.open) return;
    previous.current = document.activeElement instanceof HTMLElement ? document.activeElement : trigger.current;
    setQuery("");
    setSelection(0);
    dialog.current.showModal();
    field.current?.focus();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) || event.altKey || event.defaultPrevented) return;
      if (dialog.current?.open) {
        event.preventDefault();
        dialog.current.close();
      } else if (!document.querySelector("[role=dialog][data-state=open], dialog[open]")) {
        event.preventDefault();
        open();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function go(section: string) {
    destination.current = section;
    dialog.current?.close();
  }
  function afterClose() {
    const section = destination.current;
    destination.current = null;
    if (!section) {
      (previous.current ?? trigger.current)?.focus({ preventScroll: true });
      return;
    }
    const target = document.getElementById(section);
    if (!target) return;
    if (location.hash !== "#" + section) history.pushState(null, "", "#" + section);
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  return <>
    <button ref={trigger} className="icon-button quick-jump-trigger" type="button" aria-label="Quick jump" aria-keyshortcuts="Control+K Meta+K" title="Quick jump (Ctrl/⌘ + K)" onClick={open}>
      <Search size={18} aria-hidden="true" />
    </button>
    <dialog ref={dialog} className="quick-jump" aria-labelledby={id + "-title"} onClose={afterClose}>
      <div className="quick-jump-header">
        <h2 id={id + "-title"}>Quick jump</h2>
        <button className="icon-button" type="button" aria-label="Close quick jump" onClick={() => dialog.current?.close()}><X size={18} aria-hidden="true" /></button>
      </div>
      <label className="sr-only" htmlFor={id + "-field"}>Search the portfolio</label>
      <input id={id + "-field"} ref={field} value={query} placeholder="Search sections or projects" autoComplete="off"
        role="combobox" aria-autocomplete="list" aria-controls={id + "-list"} aria-expanded={true}
        aria-activedescendant={current ? id + "-" + current.id : undefined}
        onChange={(event) => { setQuery(event.target.value); setSelection(0); }}
        onKeyDown={(event) => {
          if (!matches.length) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setSelection((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
          } else if (event.key === "Enter" && current) {
            event.preventDefault();
            go(current.id);
          }
        }} />
      <div id={id + "-list"} role="listbox" aria-label="Portfolio destinations">
        {matches.map((item, index) => <div key={item.id} role="option"
          id={id + "-" + item.id} aria-selected={index === selection}
          onMouseMove={() => setSelection(index)}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => go(item.id)} className="quick-jump-option">
          {item.name}<ArrowUpRight size={14} aria-hidden="true" />
        </div>)}
      </div>
      {!matches.length && <p className="quick-jump-empty" role="status">No matching sections.</p>}
      <p className="quick-jump-hint">↑ ↓ to browse · Enter to open · Esc to close</p>
    </dialog>
  </>;
}
