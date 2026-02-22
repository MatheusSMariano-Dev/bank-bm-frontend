import { FaUserCircle, FaBell } from "react-icons/fa";

export default function Header() {
  return (
    <header className="header">
      <div>
        <h2>Olá, Matheus</h2>
        <p>Bem-vindo de volta</p>
      </div>

      <div className="header-icons">
        <FaBell />
        <FaUserCircle />
      </div>
    </header>
  );
}
