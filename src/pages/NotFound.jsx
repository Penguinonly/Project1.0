import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div className="page">
      <div className="empty-state">
        <p className="brand-kicker">Audio Lab</p>
        <h1 className="page-title">Halaman Tidak Ditemukan</h1>
        <p className="page-lead">
          Link yang kamu buka tidak tersedia. Kembali ke dashboard untuk
          melanjutkan.
        </p>
        <Link className="btn btn-primary" to="/">
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
