const InputField = ({ label, id, type = 'text', hint, error, ...props }) => {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <input id={id} type={type} className="field-input" {...props} />
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
};

export default InputField;
