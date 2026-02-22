import React, { useState } from "react";
import "../styles/Dashboard.css";
import { motion } from "framer-motion";
import {
  FiHome,
  FiCreditCard,
  FiBarChart2,
  FiSettings,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiEye
} from "react-icons/fi";

function Dashboard() {

  // ====== ESTADOS ======
  const [saldo, setSaldo] = useState(4850.90);
  const [mostrarSaldo, setMostrarSaldo] = useState(true);
  const [transacoes, setTransacoes] = useState([
    { id: 1, tipo: "credito", descricao: "Pix recebido", valor: 500.00 },
    { id: 2, tipo: "debito", descricao: "Netflix", valor: 39.90 }
  ]);

  // ====== FUNÇÃO SAQUE ======
  const realizarSaque = () => {
    const valor = parseFloat(prompt("Digite o valor do saque:"));

    if (isNaN(valor) || valor <= 0) {
      alert("Valor inválido.");
      return;
    }

    if (valor > saldo) {
      alert("Saldo insuficiente.");
      return;
    }

    setSaldo(saldo - valor);

    setTransacoes([
      {
        id: Date.now(),
        tipo: "debito",
        descricao: "Saque realizado",
        valor: valor
      },
      ...transacoes
    ]);
  };

  // ====== FUNÇÃO TRANSFERÊNCIA ======
  const realizarTransferencia = () => {
    const valor = parseFloat(prompt("Digite o valor da transferência:"));

    if (isNaN(valor) || valor <= 0) {
      alert("Valor inválido.");
      return;
    }

    if (valor > saldo) {
      alert("Saldo insuficiente.");
      return;
    }

    setSaldo(saldo - valor);

    setTransacoes([
      {
        id: Date.now(),
        tipo: "debito",
        descricao: "Transferência enviada",
        valor: valor
      },
      ...transacoes
    ]);
  };

  return (
    <div className="app">

      {/* HEADER */}
      <motion.header
        className="header"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <p className="welcome">Olá, Matheus</p>
          <h2>Bank BM</h2>
        </div>
        <div className="profile-circle">M</div>
      </motion.header>

      {/* SALDO */}
      <motion.section
        className="saldo-card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="saldo-top">
          <p>Saldo disponível</p>
          <FiEye
            style={{ cursor: "pointer" }}
            onClick={() => setMostrarSaldo(!mostrarSaldo)}
          />
        </div>

        <h1>
          {mostrarSaldo
            ? `R$ ${saldo.toFixed(2)}`
            : "••••••"}
        </h1>
      </motion.section>

      {/* AÇÕES */}
      <section className="acoes">

        <motion.div
          whileTap={{ scale: 0.9 }}
          className="acao"
          onClick={realizarTransferencia}
        >
          <FiArrowUpRight />
          <span>Transferir</span>
        </motion.div>

        <motion.div
          whileTap={{ scale: 0.9 }}
          className="acao"
          onClick={realizarSaque}
        >
          <FiArrowDownLeft />
          <span>Saque</span>
        </motion.div>

        <motion.div
          whileTap={{ scale: 0.9 }}
          className="acao"
        >
          <FiCreditCard />
          <span>Cartão</span>
        </motion.div>

      </section>

      {/* TRANSAÇÕES */}
      <section className="transacoes">
        <h3>Últimas movimentações</h3>

        {transacoes.map((t) => (
          <div key={t.id} className="transacao">
            <div>
              <p>{t.descricao}</p>
              <small>Agora</small>
            </div>

            <span className={t.tipo === "credito" ? "credito" : "debito"}>
              {t.tipo === "credito" ? "+" : "-"} R$ {t.valor.toFixed(2)}
            </span>
          </div>
        ))}

      </section>

      {/* NAV */}
      <nav className="bottom-nav">
        <FiHome />
        <FiCreditCard />
        <FiBarChart2 />
        <FiSettings />
      </nav>

    </div>
  );
}

export default Dashboard;