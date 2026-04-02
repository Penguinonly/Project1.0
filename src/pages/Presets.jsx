import { useDispatch, useSelector } from "react-redux"
import { setPreset, toggleMuted } from "../store"

const PRESET_NOTES = {
  Focus: "Tekankan kejernihan vokal dan detail mid agar fokus tetap stabil.",
  Chill: "Beri ruang pada bass dan ambience untuk sesi santai.",
  Podcast: "Seimbangkan gain dan noise gate agar suara tetap konsisten.",
}

function Presets() {
  const { presets, activePreset, room, muted } = useSelector((state) => state.audio)
  const dispatch = useDispatch()

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="brand-kicker">Audio Lab</p>
          <h1 className="page-title">Preset Library</h1>
          <p className="page-lead">
            Pilih mode audio sesuai aktivitas. Preset aktif akan ikut diterapkan ke
            dashboard utama.
          </p>
        </div>
        <div className="pill">
          Aktif: <strong>{activePreset}</strong>
        </div>
      </header>

      <section className="card-grid">
        {presets.map((preset) => {
          const isActive = preset === activePreset
          return (
            <div key={preset} className="info-card">
              <div className="info-head">
                <h3>{preset}</h3>
                {isActive ? <span className="tag">Aktif</span> : null}
              </div>
              <p className="muted-text">
                {PRESET_NOTES[preset] ||
                  "Sesuaikan karakter audio agar sesuai dengan suasana kerja."}
              </p>
              <button
                className={isActive ? "btn btn-light" : "btn btn-primary"}
                type="button"
                onClick={() => dispatch(setPreset(preset))}
                disabled={isActive}
              >
                {isActive ? "Sedang Aktif" : "Aktifkan Preset"}
              </button>
            </div>
          )
        })}
      </section>

      <section className="info-row">
        <div className="info-card">
          <h3>Ringkasan Studio</h3>
          <div className="status-row">
            <span className="status-label">Room</span>
            <span className="status-value">{room}</span>
          </div>
          <div className="status-row">
            <span className="status-label">Mute</span>
            <span className="status-value">{muted ? "Aktif" : "Nonaktif"}</span>
          </div>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => dispatch(toggleMuted())}
          >
            {muted ? "Unmute" : "Mute"}
          </button>
        </div>
        <div className="info-card">
          <h3>Tips Cepat</h3>
          <p className="muted-text">
            Gunakan mode Focus untuk pekerjaan detail, Chill untuk jeda santai,
            dan Podcast untuk rekaman suara.
          </p>
          <div className="pill">
            Room aktif: <strong>{room}</strong>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Presets
