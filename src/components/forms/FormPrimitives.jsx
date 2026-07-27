// src/components/forms/FormPrimitives.jsx
import { useRef } from "react";

export function Field({ label, hint, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {hint ? <div className="hint">{hint}</div> : null}
    </div>
  );
}

export function Text({ value, onChange, placeholder, type = "text" }) {
  return (
    <input
      type={type}
      value={value || ""}
      placeholder={placeholder || ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function Area({ value, onChange, placeholder, rows = 4 }) {
  return (
    <textarea
      value={value || ""}
      placeholder={placeholder || ""}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function AvatarUpload({ value, onChange }) {
  const inputRef = useRef(null);

  function onFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(f);
  }

  return (
    <div>
      {value ? (
        <img
          src={value}
          alt="Avatar preview"
          style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", marginBottom: 10 }}
        />
      ) : null}
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => inputRef.current.click()}>
          {value ? "Change photo" : "Upload photo"}
        </button>
        {value ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange("")}>
            Remove
          </button>
        ) : null}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="sr-only" onChange={onFile} />
    </div>
  );
}

export function ImageUpload({ value, onChange, label = "image" }) {
  const inputRef = useRef(null);

  function onFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(f);
  }

  return (
    <div>
      {value ? (
        <img
          src={value}
          alt={`${label} preview`}
          style={{ width: "100%", maxWidth: 260, height: 120, borderRadius: 10, objectFit: "cover", marginBottom: 10, display: "block" }}
        />
      ) : null}
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => inputRef.current.click()}>
          {value ? `Change ${label}` : `Upload ${label}`}
        </button>
        {value ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange("")}>
            Remove
          </button>
        ) : null}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="sr-only" onChange={onFile} />
    </div>
  );
}
