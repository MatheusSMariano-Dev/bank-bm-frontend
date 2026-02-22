import { FaExchangeAlt, FaMoneyBillWave, FaBarcode, FaChartLine } from "react-icons/fa";

export default function AcoesRapidas() {
  return (
    <section className="acoes">
      <div className="acao">
        <FaExchangeAlt />
        <span>Transferir</span>
      </div>

      <div className="acao">
        <FaMoneyBillWave />
        <span>Depositar</span>
      </div>

      <div className="acao">
        <FaBarcode />
        <span>Pagar</span>
      </div>

      <div className="acao">
        <FaChartLine />
        <span>Extrato</span>
      </div>
    </section>
  );
}
