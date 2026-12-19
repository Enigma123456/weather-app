function Favorites({ cities, onSelect, onRemove }) {
  if (cities.length === 0) return null

  return (
    <div className="favorites">
      <span className="favorites-title">Обрані:</span>
      {cities.map((city) => (
        <div key={city} className="favorite-chip">
          <button className="favorite-name" onClick={() => onSelect(city)}>
            {city}
          </button>
          <button
            className="favorite-remove"
            onClick={() => onRemove(city)}
            aria-label={`Видалити ${city}`}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default Favorites