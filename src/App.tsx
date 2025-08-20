import Header from "./components/Header";
import Guitar from "./components/Guitar";
import Navbar from "./components/Navbar";
import { useCart } from "./hooks/useCart";
import { useState } from "react";
import Guitars from "./pages/Guitars";
import Cart from "./pages/Car";
import Home from "./pages/HomeTemp";

function App() {
  // State

  const {
    data,
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isEmpty,
    cartTotal,
  } = useCart();
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        clearCart={clearCart}
        isEmpty={isEmpty}
        cartTotal={cartTotal}
      />
      <Navbar setCurrentPage={setCurrentPage} />
      {currentPage === "home" && <Home />}
      {currentPage === "guitars" && <Guitars />}
      {currentPage === "cart" && <Cart />}
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
