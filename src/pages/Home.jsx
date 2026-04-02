import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setPreset, setRoom, toggleMuted } from "../store"
import Counter from "../counter"

function Home() {
  const [volume, setVolume] = useState(50)
  const { room, muted, presets, activePreset } = useSelector((state) => state.audio)
  const dispatch = useDispatch()

  const increase = () => {
    setVolume((prev) => (prev < 100 ? prev + 10 : prev))
  }

  const decrease = () => {
    setVolume((prev) => (prev > 0 ? prev - 10 : prev))
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="brand">
          <span className="brand-dot" />
          <div>
            <p className="brand-kicker">Audio Lab</p>
            <h1 className="hero-title">Volume Studio</h1>
            <p className="hero-subtitle">
              Atur ruang, preset, dan level audio dengan kontrol sederhana.
            </p>
          </div>
        </div>
        <div className="hero-actions">
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => dispatch(toggleMuted())}
          >
            {muted ? "Unmute" : "Mute"}
          </button>
          <div className="pill">
            Mode: <strong>{activePreset}</strong>
          </div>
        </div>
      </header>

      <section className="panel">
        <div className="panel-left">
          <div className="panel-block">
            <h2>Room</h2>
            <p className="muted-text">
              Pilih ruang kerja untuk menyimpan preferensi audio.
            </p>
            <select
              className="select"
              value={room}
              onChange={(event) => dispatch(setRoom(event.target.value))}
            >
              <option value="Studio A">Studio A</option>
              <option value="Studio B">Studio B</option>
              <option value="Home Desk">Home Desk</option>
            </select>
          </div>

          <div className="panel-block">
            <h2>Preset</h2>
            <div className="preset-grid">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={
                    preset === activePreset ? "btn btn-primary" : "btn btn-light"
                  }
                  onClick={() => dispatch(setPreset(preset))}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel-right">
          <Counter
            label="Master Volume"
            unit="%"
            value={volume}
            increment={increase}
            decrement={decrease}
            muted={muted}
          />
          <div className="status-card">
            <p className="status-title">Status</p>
            <p className="status-text">
              {muted ? "Audio dimatikan sementara." : "Audio aktif dan stabil."}
            </p>
            <div className="status-row">
              <span className="status-label">Room</span>
              <span className="status-value">{room}</span>
            </div>
            <div className="status-row">
              <span className="status-label">Volume</span>
              <span className="status-value">{volume}%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
