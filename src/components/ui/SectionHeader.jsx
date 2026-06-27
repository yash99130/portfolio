export default function SectionHeader({ tag, title, accent }) {
  return (
    <div className="section-header">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">
        {title}
        {accent && (
          <>
            {' '}
            <span className="accent">{accent}</span>
          </>
        )}
      </h2>
      <div className="section-line" />
    </div>
  );
}
