import { useSelector } from "react-redux"

function About() {
  const { room, activePreset, muted } = useSelector((state) => state.audio)

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="brand-kicker">Audio Lab</p>
          <h1 className="page-title">Tentang Studio</h1>
          <p className="page-lead">
            Halaman ini menjelaskan fokus aplikasi dan menampilkan snapshot
            pengaturan yang sedang aktif.
          </p>
        </div>
        <div className="pill">React Router</div>
      </header>

      <section className="info-row">
        <div className="info-card">
          <h3>Snapshot Saat Ini</h3>
          <div className="status-row">
            <span className="status-label">Room</span>
            <span className="status-value">{room}</span>
          </div>
          <div className="status-row">
            <span className="status-label">Preset</span>
            <span className="status-value">{activePreset}</span>
          </div>
          <div className="status-row">
            <span className="status-label">Mute</span>
            <span className="status-value">{muted ? "Aktif" : "Nonaktif"}</span>
          </div>
        </div>

        <div className="info-card">
          <h3>Fitur Utama</h3>
          <ul className="feature-list">
            <li>Routing untuk Dashboard, Preset, dan Tentang.</li>
            <li>State audio tersinkron lewat Redux.</li>
            <li>Komponen UI konsisten di setiap halaman.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default About
