export default function Loader({ hidden }) {
  return (
    <div className={`loader${hidden ? ' hidden' : ''}`} id="loader">
      <div className="loader-content">
        <div className="loader-ring" />
        <div className="loader-text">
          Loading<span className="loader-dots" />
        </div>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
