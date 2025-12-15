import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [titleError, setTitleError] = useState("");
  const [priceError, setPriceError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [imageError, setImageError] = useState("");
  const [category, setCategory] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [loading,setLoading]=useState("")
  const [data, setData]=useState();

  const navigate = useNavigate();
    const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.escuelajs.co/api/v1/products");
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.log(error, "Failed to load the data");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCancel = () => {
  navigate("/products");
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    let isValid = true;
    setTitleError("");
    setPriceError("");
    setDescriptionError("");
    setImageError("");
    setCategoryError("");

    if (!title.trim()) {
      setTitleError("Product title is required.");
      isValid = false;
    }

    if (!price.trim()) {
      setPriceError("Product price is required.");
      isValid = false;
    } else if (Number(price) <= 0) {
      setPriceError("Price must be greater than 0.");
      isValid = false;
    }

    if (!description.trim()) {
      setDescriptionError("Product description is required.");
      isValid = false;
    }

    if (!category.trim()) {
      setCategoryError("Please select a product category.");
      isValid = false;
    }

  if (!image.trim()) {
  setImageError("Product image URL is required.");
  isValid = false;
} else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|bmp)(\?.*)?$/i.test(image)) {
  setImageError("Please enter a valid image URL.");
  isValid = false;
}


    if (!isValid) return;

    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          price: Number(price),
          description,
          categoryId: 1,
          images: [image],
        }),
      });

      if (!res.ok) throw new Error("Failed to add product");
      navigate("/products");
    } catch (err) {
      alert("Something went wrong while adding the product.");
    }
  };
   const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (e.target.value.trim()) setTitleError("");
  };

  const handlePriceChange = (e) => {
    setPrice(e.target.value);
    if (e.target.value.trim() && Number(e.target.value) > 0) setPriceError("");
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
    if (e.target.value.trim()) setDescriptionError("");
  };

  const handleImageChange = (e) => {
    setImage(e.target.value);
    setImageError("");
    if (/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|bmp)(\?.*)?$/i.test(e.target.value))
      setImageError("");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 mt-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-green-600">
          Add New Product
        </h2>
        <p className="text-gray-500 text-center mb-8 text-sm">
          Please fill all required product details
        </p>

    
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-1">
            Product Title
          </label>
          <input
            type="text"
            placeholder="Enter product title"
            value={title}
            onChange={handleTitleChange}
            className={`border p-3 w-full rounded ${
              titleError ? "border-red-500" : "border-gray-300"
            }`}
          />
          {titleError && (
            <p className="text-red-500 text-sm mt-1">{titleError}</p>
          )}
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-1">Price</label>
          <input
            type="number"
            placeholder="Enter product price"
            value={price}
            onChange={handlePriceChange}
            className={`border p-3 w-full rounded ${
              priceError ? "border-red-500" : "border-gray-300"
            }`}
          />
          {priceError && (
            <p className="text-red-500 text-sm mt-1">{priceError}</p>
          )}
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-1">
            Description
          </label>
          <textarea
            placeholder="Enter product description"
            value={description}
            onChange={handleDescriptionChange}
            className={`border p-3 w-full rounded ${
              descriptionError ? "border-red-500" : "border-gray-300"
            }`}
            rows={4}
          />
          {descriptionError && (
            <p className="text-red-500 text-sm mt-1">{descriptionError}</p>
          )}
        </div>
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (e.target.value.trim()) setCategoryError("");
            }}
            className={`border p-3 w-full rounded bg-white ${
              categoryError ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select Category</option>
            {data &&
              data.map((item,index) => (
                <option key={index} value={item.category.id}>
                  {item.category.id}
                </option>
              ))}
          </select>
          {categoryError && (
            <p className="text-red-500 text-sm mt-1">{categoryError}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            Image URL
          </label>
          <input
            type="text"
            placeholder="Enter image URL"
            value={image}
            onChange={handleImageChange}
            className={`border p-3 w-full rounded ${
              imageError ? "border-red-500" : "border-gray-300"
            }`}
          />
          {imageError && (
            <p className="text-red-500 text-sm mt-1">{imageError}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-lg font-semibold cursor-pointer"
        >
          + Add Product
        </button>
          <button
          type="button"
          onClick={handleCancel}
          className="mt-3 bg-gray-300 hover:bg-gray-400 text-gray-800 w-full py-3 rounded-lg font-semibold cursor-pointer"
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
