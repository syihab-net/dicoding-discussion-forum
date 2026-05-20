import { useState } from 'react';
import Button from './Button';
import TextAreaField from './TextAreaField';

const CommentComposer = ({ onSubmit, status = 'idle', placeholder = 'Tambahkan balasan...' }) => {
  const [content, setContent] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!content.trim()) return;
    const result = await onSubmit?.(content);
    if (result !== false) {
      setContent('');
    }
  };

  return (
    <form className="comment-composer" onSubmit={handleSubmit}>
      <TextAreaField
        id="comment-content"
        label="Tulis komentar"
        rows={3}
        placeholder={placeholder}
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />
      <Button type="submit" variant="secondary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Mengirim...' : 'Kirim'}
      </Button>
    </form>
  );
};

export default CommentComposer;
