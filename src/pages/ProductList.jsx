import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const ProductList = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.escuelajs.co/api/v1/products");
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.log(error, "Failed to load the data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
        method: "DELETE",
      });
      fetchProducts();
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="p-16">
   
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Product List</h2>
        <button
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded shadow cursor-pointer"
          onClick={() => navigate("/add-product")}
        >
          + Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {product.map((item) => (
          <div
            key={item.id}
            className="border-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 bg-white"
          >
         
            <img
              src={item.images?.[0]}
              alt={item.title}
              className="w-full h-60 object-fit"
            />

           
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800 truncate">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {item.description}
              </p>

              <p className="text-gray-500 font-semibold mt-2">
                Rs.{item.price}/-
              </p>

              <div className="flex justify-between mt-4 text-sm">
                <button
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  View
                </button>
                <button
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded cursor-pointer"
                  onClick={() => navigate(`/edit-product/${item.id}`)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded cursor-pointer"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
