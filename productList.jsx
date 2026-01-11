import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";

const plants = {
  Indoor: [
    { id: 1, name: "Aloe Vera", price: 200 },
    { id: 2, name: "Snake Plant", price: 300 },
    { id: 3, name: "Peace Lily", price: 250 },
    { id: 4, name: "Spider Plant", price: 180 },
    { id: 5, name: "ZZ Plant", price: 350 },
    { id: 6, name: "Rubber Plant", price: 400 }
  ],
  Outdoor: [
    { id: 7, name: "Rose", price: 150 },
    { id: 8, name: "Jasmine", price: 120 },
    { id: 9, name: "Hibiscus", price: 200 },
    { id: 10, name: "Tulip", price: 220 },
    { id: 11, name: "Sunflower", price: 100 },
    { id: 12, name: "Marigold", price: 90 }
  ],
  Medicinal: [
    { id: 13, name: "Tulsi", price: 80 },
    { id: 14, name: "Mint", price: 60 },
    { id: 15, name: "Neem", price: 110 },
    { id: 16, name: "Amla", price: 130 },
    { id: 17, name: "Brahmi", price: 140 },
    { id: 18, name: "Ashwagandha", price: 160 }
  ]
};

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  return (
    <div style={{ padding: "20px" }}>
      {Object.keys(plants).map(category => (
        <div key={category}>
          <h2>{category} Plants</h2>
          {plants[category].map(p => (
            <div key={p.id}>
              <span>{p.name} - ₹{p.price}</span>
              <button
                disabled={cart.some(item => item.id === p.id)}
                onClick={() => dispatch(addToCart(p))}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
export default ProductList;