function FilterDropdown({ onFilter }) {
  return (
    <div>
      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="">Semua</option>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>
    </div>
  );
}

export default FilterDropdown;