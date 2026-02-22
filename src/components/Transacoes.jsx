export default function Transacoes() {
  return (
    <section className="transacoes">
      <h3>Últimas transações</h3>

      <div className="transacao">
        <div>
          <strong>Depósito</strong>
          <p>Hoje</p>
        </div>
        <span className="credito">+ R$ 500,00</span>
      </div>

      <div className="transacao">
        <div>
          <strong>Transferência</strong>
          <p>Ontem</p>
        </div>
        <span className="debito">- R$ 120,00</span>
      </div>
    </section>
  );
}
