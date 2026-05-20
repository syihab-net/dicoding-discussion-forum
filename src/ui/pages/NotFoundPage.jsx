import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <Link className="btn btn-primary" to="/">
        Kembali
      </Link>
    </div>
  );
};

export default NotFoundPage;
