import { useState } from "react";

function Accordion({ steps }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {open ? "Tutup" : "Lihat Langkah"}
      </button>

      <div style={{
        maxHeight: open ? "200px" : "0px",
        overflow: "hidden",
        transition: "0.3s ease"
      }}>
        {steps.map((s, i) => (
          <p key={i}>{i + 1}. {s}</p>
        ))}
      </div>
    </div>
  );
}

export default Accordion;