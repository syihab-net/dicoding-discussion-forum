import styledComponents, { css } from 'styled-components';

const styled = styledComponents;

const variantStyles = {
  primary: css`
    color: #ffffff;
    background: ${({ theme }) => theme.colors.primary};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryDark};
    }
  `,
  secondary: css`
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceAlt};
    border-color: rgba(63, 94, 251, 0.2);

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryGhost};
    }
  `,
  ghost: css`
    padding: 0.4rem 1rem;
    color: ${({ theme }) => theme.colors.textMuted};
    background: transparent;
    border-color: transparent;

    &:hover:not(:disabled) {
      color: ${({ theme }) => theme.colors.primary};
    }
  `,
};

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-radius: ${({ theme }) => theme.radius.input};
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  background: transparent;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ $variant }) => variantStyles[$variant] || variantStyles.primary}
`;

const Button = ({ variant = 'primary', type = 'button', ...props }) => {
  return <StyledButton type={type} $variant={variant} {...props} />;
};

export default Button;
