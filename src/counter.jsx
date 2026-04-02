function Counter({ label, value, unit, increment, decrement, muted }) {
  const displayValue = muted ? 0 : value

  return (
    <div className="counter">
      <div className="counter-head">
        <div>
          <p className="counter-label">{label}</p>
          <p className="counter-value">
            {displayValue}
            {unit}
          </p>
        </div>
        <span className={muted ? "badge badge-warn" : "badge"}>
          {muted ? "Muted" : "Live"}
        </span>
      </div>

      <div className="meter">
        <div className="meter-fill" style={{ width: `${displayValue}%` }} />
      </div>

      <div className="counter-actions">
        <button
          className="btn btn-primary"
          type="button"
          onClick={increment}
          disabled={muted}
        >
          +
        </button>
        <button
          className="btn btn-light"
          type="button"
          onClick={decrement}
          disabled={muted}
        >
          -
        </button>
      </div>
      <p className="muted-text">
        {muted
          ? "Volume terkunci saat mute aktif."
          : "Gunakan tombol untuk menaikkan atau menurunkan level."}
      </p>
    </div>
  )
}

export default Counter
