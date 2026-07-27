// src/components/Marquee.jsx
export default function Marquee({ items, speed = 28 }) {
  const doubled = items.concat(items);
  return (
    <div className="pf-marquee" aria-hidden={false}>
      <div className="pf-marquee-track" style={{ animationDuration: speed + "s" }}>
        {doubled.map((it, i) => (
          <span className="pf-marquee-item" key={i}>
            {it} <span className="pf-marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
