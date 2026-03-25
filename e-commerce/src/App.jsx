// App.jsx
import React, { useState } from "react";
import NavBar from "./component/NavBar";
import Banner from "./component/Banner";
import Filters from "./component/Filter";
import ProductCard from "./component/ProductCard";
import productsData from "./data/product";

const App = () => {
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [rating, setRating] = useState("");
  const [search, setSearch] = useState("");

  let filteredProducts = productsData
    .filter((p) =>
      category ? p.category === category : true
    )
    .filter((p) =>
      rating ? p.rating >= rating : true
    )
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

  
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div>
      <NavBar search={search} setSearch={setSearch} />
      <Banner />
      <Filters
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        rating={rating}
        setRating={setRating}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default App;
