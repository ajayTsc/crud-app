import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: product.title,
        price: Number(product.price),
        description: product.description,
        images: [product.images[0]],
      }),
    });

    navigate("/products");
  };

  useEffect(() => {
    const loadProduct = async () => {
      const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
      const data = await res.json();
      setProduct(data);
      setLoading(false);
    };
    loadProduct();
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Edit Product
        </h2>

        <form onSubmit={handleUpdate} className="space-y-5">
        
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Product Title
            </label>
            <input
              type="text"
              value={product.title}
              onChange={(e) =>
                setProduct({ ...product, title: e.target.value })
              }
              className="w-full border border-gray-300 p-3 rounded-lg "
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Price</label>
            <input
              type="number"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Description
            </label>
            <textarea
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2"
              rows={4}
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Image URL
            </label>
            <input
              type="text"
              value={product.images[0]}
              onChange={(e) =>
                setProduct({ ...product, images: [e.target.value] })
              }
              className="w-full border border-gray-300 p-3 rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold p-3 rounded-lg shadow-md cursor-pointer"
          >
            Update Product
          </button>

        
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium p-3 rounded-lg transition cursor-pointer"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
