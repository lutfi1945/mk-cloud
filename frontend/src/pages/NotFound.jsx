
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function NotFound() {
  return (
    <MainLayout>
      <div className="container text-center mt-5">
        <h1 className="display-1 fw-bold">404</h1>
        <h3>Halaman Tidak Ditemukan</h3>
        <p className="text-muted">
          Maaf, halaman yang kamu cari tidak tersedia.
        </p>

        <Link to="/" className="btn btn-primary">
          Kembali ke Dashboard
        </Link>
      </div>
    </MainLayout>
  );
}

export default NotFound;
