import { db } from "../data/db";
import Guitar from "../components/Guitar";
import { useCart } from "../hooks/useCart";

const Guitarras = () => {
  const { addToCart } = useCart();

  return (
    <main className="container-xl">
      <h2 className="heading">Nuestra Colección</h2>
      <div className="guitarras-grid">
        {db.map((guitar) => (
          <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} />
        ))}
      </div>
    </main>
  );
};

export default Guitarras;
