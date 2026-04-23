function RecipeCard({ data }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <h3>{data.resep}</h3>
      <p>Kategori: {data.nama_kategori}</p>
      <p>Kesulitan: {data.level}</p>
      <p>Bahan: {data.bahan}</p>
      <p>Langkah: {data.langkah}</p>
    </div>
  );
}

export default RecipeCard;