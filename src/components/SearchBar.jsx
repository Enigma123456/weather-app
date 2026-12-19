import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (trimmed) {
      onSearch(trimmed)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Введіть місто..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Знайти</button>
    </form>
  )
}

export default SearchBar