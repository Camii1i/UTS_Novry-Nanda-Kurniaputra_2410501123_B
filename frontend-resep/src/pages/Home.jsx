import { useState, useEffect } from "react";
import FilterDropdown from "../components/FilterDropdown";
import RecipeCard from "../components/RecipeCard";
import ModalForm from "../components/ModalForm";
import { getRecipes, addRecipe } from "../services/api";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [filter, setFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getRecipes();

      console.log("DATA API:", res.data);

      setRecipes(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error ambil data:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (data) => {
    try {
      await addRecipe(data);
      alert("Resep berhasil ditambahkan!");
      fetchData();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Gagal tambah resep!");
    }
  };

  // 🔥 FIX FILTER TOTAL
  const filtered = recipes.filter((r) => {
    if (!filter) return true;

    return (
      r.level?.toLowerCase() === filter.toLowerCase()
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍽️ Resep Nusantara</h1>

      <button onClick={() => setShowModal(true)}>
        + Tambah Resep
      </button>

      <br /><br />

      <FilterDropdown onFilter={setFilter} />

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length > 0 ? (
        filtered.map((item, i) => (
          <RecipeCard key={i} data={item} />
        ))
      ) : (
        <p>Tidak ada resep</p>
      )}

      <ModalForm
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAdd}
      />
    </div>
  );
}

export default Home;