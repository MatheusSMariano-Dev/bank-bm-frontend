import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function SaldoCard() {
  const [mostrarSaldo, setMostrarSaldo] = useState(true);

  return (
    <section className="saldo-card">
      <div className="saldo-top">
        <p>Saldo disponível</p>
        <button onClick={() => setMostrarSaldo(!mostrarSaldo)}>
          {mostrarSaldo ? <FaEye /> : <FaEyeSlash />}
        </button>
      </div>

      <h1>
        {mostrarSaldo ? "R$ 4.580,90" : "••••••"}
      </h1>
    </section>
  );
}
