import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.escuelajs.co/api/v1/products/${id}`
      );
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.log("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p className="text-center mt-8">Product not found</p>;
  const createdDate = new Date(product.creationAt).toLocaleString();
  const updatedDate = new Date(product.updatedAt).toLocaleString();

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-12 mt-16">
      <button
        onClick={() => navigate("/products")}
        className="mb-4 text-blue-600 hover:underline font-medium cursor-pointer"
      >
         Back to Product List
      </button>

      <h2 className="text-3xl font-bold mb-4 text-gray-900">{product.title}</h2>
      <div className="flex gap-3 overflow-x-auto mb-6 py-2">
        {product.images && product.images.length > 0 ? (
          product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={product.title}
              className="h-48 w-48 object-cover rounded-lg border hover:scale-105 transition-transform duration-300"
            />
          ))
        ) : (
          <p className="text-gray-500">No images available</p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Product ID:</span> {product.id}
          </p>
          <p className="text-gray-700 mb-1">
            <span className="font-semibold">Slug:</span> {product.slug}
          </p>
          <p className="text-green-600 font-semibold mb-1 text-lg">
            Price: Rs. {product.price}
          </p>
        </div>
        <div>
          <p className="text-gray-700 mb-1 line-clamp-4">
            <span className="font-semibold">Description:</span> {product.description}
          </p>
        </div>
      </div>
      {product.category && (
        <div className="border-t border-gray-200 pt-4 mb-6">
          <h4 className="font-semibold mb-2 text-gray-900 text-lg">Category</h4>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">Name:</span> {product.category.name}
              </p>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">Slug:</span> {product.category.slug}
              </p>
            </div>
            {product.category.image && (
              <img
                src={product.category.image}
                alt={product.category.name}
                className="h-24 w-24 object-cover rounded-lg border shadow-sm"
              />
            )}
          </div>
        </div>
      )}
      <div className="text-sm text-gray-500 flex flex-col gap-1">
        <p>
          <span className="font-semibold">Created At:</span> {createdDate}
        </p>
        <p>
          <span className="font-semibold">Updated At:</span> {updatedDate}
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;
