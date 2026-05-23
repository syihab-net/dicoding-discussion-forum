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

const FieldInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.radius.input};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  font-size: 1rem;
`;

const FieldHint = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.85rem;
`;

const FieldError = styled.span`
  color: var(--danger);
  font-size: 0.9rem;
`;

const InputField = ({ label, id, type = 'text', hint, error, ...props }) => {
  return (
    <Field>
      {label && <FieldLabel>{label}</FieldLabel>}
      <FieldInput id={id} type={type} {...props} />
      {hint && !error && <FieldHint>{hint}</FieldHint>}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};

export default InputField;
