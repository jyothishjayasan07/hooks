import React, { useEffect, useState } from "react";
import axios from "axios";

const Api = () => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/1")
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!product) return <p>Loading </p>;

  return (
    <div>
      <h1>Name: {product.title}</h1>
      <img width={200} src={product.image} alt={product.title} />
      <h1>Price: {product.price}</h1>
      <p>{product.description}</p>
      <h2>{product.category}</h2>
    </div>
  );
};

export default Api;
