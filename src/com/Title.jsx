function Title({ txt01, txt02, txt03 }) {
  return (
    <div className="title">
      <h2 style={{ whiteSpace: "pre-line" }}>
        {txt01}
        <span>{txt02}</span>
        {txt03}
      </h2>
    </div>
  );
}
export default Title;
