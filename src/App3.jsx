import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const[categories,setCategories]

  useEffect(() => {
  const timer = setTimeout(() => {
    fetch(`https://dummyjson.com/products/search?q=${search}`)
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, 500);

  return () => clearTimeout(timer);

}, [search]);
useEffect(()=>{
     fetch(`https://dummyjson.com/products/search?q=${search}`)
      .then(res => res.json())
      .then(data => setProducts(data.products));v
})

  return (
    <div>
      <h1>ShopSmart</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {products.map(product => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>Price: ${product.price}</p>
          <p>Rating: {product.rating}</p>
        </div>
      ))}
    </div>
  );
}

export default App;