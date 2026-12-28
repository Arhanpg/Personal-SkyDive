import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import type { SessionState } from "./data";

export type IconName = "home" | "plus" | "activity" | "clock" | "workflow" | "plug" | "shield" | "heart-pulse" | "sun" | "moon" | "command" | "arrow-right" | "chevron-down" | "check" | "x" | "pause" | "play" | "stop" | "mic" | "keyboard" | "sparkles" | "external" | "copy" | "monitor" | "globe" | "lock" | "alert" | "refresh" | "menu" | "close" | "eye" | "shield-check" | "file" | "wifi" | "wifi-off" | "search" | "more" | "settings" | "book" | "terminal" | "arrow-up-right" | "check-circle" | "alert-circle" | "info" | "hand";

const ICON_PATHS: Record<IconName, string> = {
  home: "M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9 20v-6h6v6",
  plus: "M12 5v14M5 12h14",
  activity: "M3 12h4l3-8 4 16 3-8h4",
  clock: "M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  workflow: "M6 4h12v5H6zM6 15h12v5H6zM12 9v6",
  plug: "M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z",
  "heart-pulse": "M3 12h4l2-5 4 10 2-5h6",
  sun: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  moon: "M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z",
  command: "M9 9h6v6H9zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m12 0h3M3 15h3m12 0h3",
  "arrow-right": "M5 12h14m-7-7 7 7-7 7",
  "chevron-down": "m6 9 6 6 6-6",
  check: "m5 12 4 4L19 6",
  x: "m6 6 12 12M18 6 6 18",
  pause: "M8 5v14M16 5v14",
  play: "m8 5 12 7-12 7z",
  stop: "M6 6h12v12H6z",
  mic: "M12 18v4m-4 0h8m-4-4a4 4 0 0 0 4-4V7a4 4 0 1 0-8 0v7a4 4 0 0 0 4 4Zm-8-6v2a8 8 0 0 0 16 0v-2",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M19 10h.01M7 14h.01M11 14h6",
  sparkles: "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z",
  external: "M14 4h6v6m0-6-9 9M18 13v6H5V6h6",
  copy: "M8 8V4h12v12h-4M4 8h12v12H4z",
  monitor: "M3 4h18v13H3zM8 21h8m-4-4v4",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-10-10h20M12 2a15 15 0 0 1 0 20m0-20a15 15 0 0 0 0 20",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4",
  alert: "M12 3 2.8 20h18.4L12 3Zm0 6v5m0 3h.01",
  refresh: "M20 7v5h-5M4 17v-5h5m11-1a8 8 0 0 0-14-4L4 12m16 0-1 5a8 8 0 0 1-14 0",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M18 6 6 18",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  "shield-check": "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-11 3 3 5-6",
  file: "M14 2H6v20h12V8Zm0 0v6h6M9 13h6m-6 4h6",
  wifi: "M5 12.5a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0m-5 3h.01",
  "wifi-off": "m3 3 18 18M5 12.5a11 11 0 0 1 8.5-1.5M8 16a6 6 0 0 1 4-1.5",
  search: "m20 20-4.5-4.5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 12a8 8 0 0 1 .2-1.8l-2-1.5 2-3.4 2.4.9a8 8 0 0 1 3.1-1.8L10 2h4l.4 2.4a8 8 0 0 1 3.1 1.8l2.4-.9 2 3.4-2 1.5a8 8 0 0 1 0 3.6l2 1.5-2 3.4-2.4-.9a8 8 0 0 1-3.1 1.8L14 22h-4l-.4-2.4a8 8 0 0 1-3.1-1.8l-2.4.9-2-3.4 2-1.5A8 8 0 0 1 4 12Z",
  book: "M4 4h7v16H4zM13 4h7v16h-7zM11 7h2m-2 4h2",
  terminal: "m4 6 6 6-6 6m8 0h8",
  "arrow-up-right": "M7 17 17 7M7 7h10v10",
  "check-circle": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-13-1 3 3 5-6",
  "alert-circle": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5m0 4h.01",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14h.01M11 11h1v5h1",
  hand: "M8 12V5a2 2 0 0 1 4 0v6-8a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v9c0 4-3 7-7 7h-1c-2 0-3.5-1-4.5-2.5L4 15a2 2 0 0 1 3-2l1 1",
};

export function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={ICON_PATHS[name]} /></svg>;
}

type ButtonVariant = "primary" | "secondary" | "quiet" | "danger" | "success" | "outline";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  iconAfter?: IconName;
  fullWidth?: boolean;
}
export function Button({ variant = "secondary", size = "md", icon, iconAfter, fullWidth, className = "", children, ...props }: ButtonProps) {
  return <button className={`button button--${variant} button--${size}${fullWidth ? " button--full" : ""} ${className}`} {...props}>
    {icon ? <Icon name={icon} size={16} /> : null}<span>{children}</span>{iconAfter ? <Icon name={iconAfter} size={16} /> : null}
  </button>;
}

export function Badge({ children, tone = "neutral", icon }: { children: ReactNode; tone?: "neutral" | "good" | "warning" | "danger" | "info" | "active"; icon?: IconName }) {
  return <span className={`badge badge--${tone}`}>{icon ? <Icon name={icon} size={13} /> : null}{children}</span>;
}

export function Card({ children, className = "", padding = "md" }: { children: ReactNode; className?: string; padding?: "sm" | "md" | "lg" }) {
  return <section className={`card card--${padding} ${className}`}>{children}</section>;
}

export function SectionHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="section-header">
    <div>{eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}<h2>{title}</h2>{description ? <p>{description}</p> : null}</div>
    {action ? <div className="section-header__action">{action}</div> : null}
  </div>;
}

export function Field({ label, hint, id, className = "", ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; className?: string }) {
  return <label className={`field ${className}`} htmlFor={id}>
    <span className="field__label">{label}</span><input id={id} className="text-input" {...props} />
    {hint ? <span className="field__hint">{hint}</span> : null}
  </label>;
}

export function TextAreaField({ label, hint, id, className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; className?: string }) {
  return <label className={`field ${className}`} htmlFor={id}>
    <span className="field__label">{label}</span><textarea id={id} className="text-area" {...props} />
    {hint ? <span className="field__hint">{hint}</span> : null}
  </label>;
}

export function SelectField({ label, id, children, className = "", ...props }: { label: string; id: string; children: ReactNode; className?: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return <label className={`field ${className}`} htmlFor={id}>
    <span className="field__label">{label}</span><select id={id} className="select-input" {...props}>{children}</select>
  </label>;
}

export function ToggleRow({ title, description, checked, onChange, disabled = false, tag }: { title: string; description: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean; tag?: string }) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return <div className="toggle-row">
    <div className="toggle-row__copy"><span id={`${id}-label`} className="field__label">{title}</span><p>{description}</p>{tag ? <span className="field__hint">{tag}</span> : null}</div>
    <button id={id} type="button" role="switch" aria-checked={checked} aria-labelledby={`${id}-label`} disabled={disabled} className={`switch ${checked ? "is-on" : ""}`} onClick={() => onChange(!checked)}><span /></button>
  </div>;
}

export function StatusBadge({ state }: { state: SessionState }) {
  const tone = state === "Completed" ? "good" : ["Awaiting Approval", "Paused", "Offline", "Uncertain"].includes(state) ? "warning" : ["Failed", "Stopped"].includes(state) ? "danger" : ["Executing", "Observing", "Listening", "Planning", "Verifying"].includes(state) ? "active" : "neutral";
  return <Badge tone={tone as "good" | "warning" | "danger" | "active" | "neutral"}>{state}</Badge>;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}

export function Notice({ title, children, tone = "info" }: { title: string; children: ReactNode; tone?: "info" | "warning" | "danger" | "success" }) {
  return <div className={`notice notice--${tone}`} role={tone === "danger" ? "alert" : "note"}>
    <Icon name={tone === "success" ? "check-circle" : tone === "warning" || tone === "danger" ? "alert-circle" : "info"} size={18} />
    <div><strong>{title}</strong><p>{children}</p></div>
  </div>;
}

export function Divider() { return <div className="divider" aria-hidden="true" />; }
