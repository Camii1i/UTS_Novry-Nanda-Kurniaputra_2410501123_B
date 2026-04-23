import { useState, useEffect } from "react";

function ModalForm({ isOpen, onClose, onSubmit }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [kesulitan, setKesulitan] = useState("");
  const [bahan, setBahan] = useState([""]);
  const [langkah, setLangkah] = useState([""]);

  const [showAnim, setShowAnim] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShowAnim(true), 10);
    }
  }, [isOpen]);

  const handleClose = () => {
    setShowAnim(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleSubmit = () => {
    if (!nama || !kategori || !kesulitan) {
      alert("Semua field wajib diisi!");
      return;
    }

    if (bahan.length < 1 || langkah.length < 1) {
      alert("Minimal 1 bahan & 1 langkah");
      return;
    }

    if (window.confirm("Yakin tambah resep?")) {

      // 🔥 INI YANG DIUBAH
      onSubmit({
        resep: nama,
        bahan: bahan.join(", "),
        langkah: langkah.join(" | "),
        kategori_id: kategori,
        kesulitan_id: kesulitan
      });

      setNama("");
      setKategori("");
      setKesulitan("");
      setBahan([""]);
      setLangkah([""]);

      handleClose();
    }
  };

  if (!isOpen && !showAnim) return null;

  return (
    <div style={overlay(showAnim)} onClick={handleClose}>
      <div style={modal(showAnim)} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Tambah Resep
        </h2>

        {/* NAMA */}
        <input
          style={input}
          placeholder="Nama Resep"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        {/* 🔥 KATEGORI (GANTI JADI SELECT ID) */}
        <select
          style={input}
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        >
          <option value="">Pilih Kategori</option>
          <option value="1">Makanan Utama</option>
          <option value="2">Minuman</option>
          <option value="3">Snack</option>
        </select>

        {/* 🔥 KESULITAN (PAKAI ID) */}
        <select
          style={input}
          value={kesulitan}
          onChange={(e) => setKesulitan(e.target.value)}
        >
          <option value="">Pilih Kesulitan</option>
          <option value="1">Mudah</option>
          <option value="2">Sedang</option>
          <option value="3">Sulit</option>
        </select>

        <h4>Bahan</h4>
        {bahan.map((b, i) => (
          <input
            key={i}
            style={input}
            placeholder={`Bahan ${i + 1}`}
            value={b}
            onChange={(e) => {
              const newBahan = [...bahan];
              newBahan[i] = e.target.value;
              setBahan(newBahan);
            }}
          />
        ))}

        <button style={btnSecondary} onClick={() => setBahan([...bahan, ""])}>
          + Tambah Bahan
        </button>

        <h4>Langkah</h4>
        {langkah.map((l, i) => (
          <input
            key={i}
            style={input}
            placeholder={`Langkah ${i + 1}`}
            value={l}
            onChange={(e) => {
              const newLangkah = [...langkah];
              newLangkah[i] = e.target.value;
              setLangkah(newLangkah);
            }}
          />
        ))}

        <button style={btnSecondary} onClick={() => setLangkah([...langkah, ""])}>
          + Tambah Langkah
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
          <button style={btnPrimary} onClick={handleSubmit}>
            Submit
          </button>

          <button style={btnClose} onClick={handleClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// STYLE (TIDAK DIUBAH)
const overlay = (show) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
  opacity: show ? 1 : 0,
  transition: "opacity 0.3s ease"
});

const modal = (show) => ({
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  width: "400px",
  maxHeight: "90vh",
  overflowY: "auto",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  transform: show ? "scale(1)" : "scale(0.8)",
  opacity: show ? 1 : 0,
  transition: "all 0.3s ease"
});

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const btnPrimary = {
  background: "#4CAF50",
  color: "#fff",
  padding: "10px 15px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const btnSecondary = {
  background: "#ddd",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "10px"
};

const btnClose = {
  background: "#f44336",
  color: "#fff",
  padding: "10px 15px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default ModalForm;