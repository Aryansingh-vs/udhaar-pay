function SectionTitle({ tag, title, subtitle }) {
  return (
    <div className="section-title">
      {tag ? <p className="eyebrow">{tag}</p> : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

export default SectionTitle;
