import { useState } from 'react';
import Button from './Button';
import InputField from './InputField';
import TextAreaField from './TextAreaField';

const ThreadComposer = ({ onSubmit, status = 'idle', error = null }) => {
  const [form, setForm] = useState({
    title: '',
    body: '',
    category: '',
  });

  const handleChange = (field) => (event) => {
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title || !form.body) return;
    const result = await onSubmit?.(form);
    if (result !== false) {
      setForm({ title: '', body: '', category: '' });
    }
  };

  return (
    <form className="thread-composer" onSubmit={handleSubmit}>
      <h2 className="composer-title">Bagikan sesuatu</h2>
      <InputField
        id="thread-title"
        label="Judul"
        placeholder="Judul menarik"
        value={form.title}
        onChange={handleChange('title')}
      />
      <TextAreaField
        id="thread-body"
        label="Apa yang ingin kamu bahas?"
        placeholder="Tulis isi pikiranmu"
        rows={5}
        value={form.body}
        onChange={handleChange('body')}
      />
      <InputField
        id="thread-category"
        label="Kategori"
        placeholder="Tag topik (opsional)"
        value={form.category}
        onChange={handleChange('category')}
        hint="Singkat saja"
      />
      {error && <p className="form-error">{error}</p>}
      <Button type="submit" variant="primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Mengirim...' : 'Kirim Thread'}
      </Button>
    </form>
  );
};

export default ThreadComposer;
