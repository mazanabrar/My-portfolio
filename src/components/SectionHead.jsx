/** Consistent section heading: "01 — Label", title (split-revealed), optional intro. */
export default function SectionHead({ index, label, title, id, children }) {
  return (
    <header className="section-head">
      <p className="eyebrow" data-reveal>
        <span className="idx">{index}</span>
        <span className="bar" aria-hidden="true" />
        {label}
      </p>
      <h2 id={id} data-split>{title}</h2>
      {children && <p data-reveal>{children}</p>}
    </header>
  );
}
