import React, { useEffect, useState } from "react";
import API from "../services/api";

function ProductTable() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Price</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;