const TextAreaField = ({ label, id, hint, error, rows = 4, ...props }) => {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <textarea id={id} rows={rows} className="field-input field-textarea" {...props} />
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
};

export default TextAreaField;
