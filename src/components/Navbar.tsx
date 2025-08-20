import React from "react";

interface Props {
  setCurrentPage: (page: string) => void;
}

const Navbar: React.FC<Props> = ({ setCurrentPage }) => {
  return (
    <nav className="nav">
      <button onClick={() => setCurrentPage("home")}>Inicio</button>
      <button onClick={() => setCurrentPage("guitarras")}>Guitarras</button>
      <button onClick={() => setCurrentPage("carrito")}>Carrito</button>
    </nav>
  );
};

export default Navbar;
