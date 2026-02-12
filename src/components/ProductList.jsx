import ProductCard from "./ProductCard";
import { products } from "../data";

const ProductList = ({ addToCart }) => {
  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductList;
