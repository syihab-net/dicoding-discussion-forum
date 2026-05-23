import styledComponents from 'styled-components';

const styled = styledComponents;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const FieldLabel = styled.span`
  font-weight: 600;
  font-size: 0.95rem;
`;

const FieldTextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.radius.input};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  font-size: 1rem;
  resize: vertical;
`;

const FieldHint = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.85rem;
`;

const FieldError = styled.span`
  color: var(--danger);
  font-size: 0.9rem;
`;

const TextAreaField = ({ label, id, hint, error, rows = 4, ...props }) => {
  return (
    <Field>
      {label && <FieldLabel>{label}</FieldLabel>}
      <FieldTextArea id={id} rows={rows} {...props} />
      {hint && !error && <FieldHint>{hint}</FieldHint>}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};

export default TextAreaField;
