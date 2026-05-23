/**
 * Skenario pengujian:
 * - ThreadComposer harus memanggil onSubmit dengan data form yang diisi pengguna.
 * - ThreadComposer harus mengosongkan form setelah submit berhasil.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from 'styled-components';

import ThreadComposer from './ThreadComposer';
import { appTheme } from '../theme/theme';

describe('ThreadComposer component', () => {
  it('should submit thread payload from user input', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(true);

    render(
      <ThemeProvider theme={appTheme}>
        <ThreadComposer onSubmit={onSubmit} />
      </ThemeProvider>,
    );

    await user.type(screen.getByLabelText('Judul'), 'Belajar React');
    await user.type(screen.getByLabelText('Apa yang ingin kamu bahas?'), 'Mari bahas Redux.');
    await user.type(screen.getByPlaceholderText('Tag topik (opsional)'), 'react');
    await user.click(screen.getByRole('button', { name: 'Kirim Thread' }));

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Belajar React',
      body: 'Mari bahas Redux.',
      category: 'react',
    });
  });

  it('should reset form fields after successful submit', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(true);

    render(
      <ThemeProvider theme={appTheme}>
        <ThreadComposer onSubmit={onSubmit} />
      </ThemeProvider>,
    );

    const titleInput = screen.getByLabelText('Judul');
    const bodyInput = screen.getByLabelText('Apa yang ingin kamu bahas?');

    await user.type(titleInput, 'Judul Thread');
    await user.type(bodyInput, 'Isi thread.');
    await user.click(screen.getByRole('button', { name: 'Kirim Thread' }));

    expect(titleInput).toHaveValue('');
    expect(bodyInput).toHaveValue('');
  });
});
