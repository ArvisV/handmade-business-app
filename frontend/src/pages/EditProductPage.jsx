import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProductPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setTitle(data.title || "");
        setDescription(data.description || "");
        setPrice(data.price || "");
        setCostPrice(data.costPrice || 0);
        setQuantity(data.quantity || "");
        setCategoryId(data.categoryId || "");
        setCurrentImage(data.imageUrl || "");
      } catch (error) {
        console.log(error);
      }
    };

    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/categories`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
    fetchCategories();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("costPrice", costPrice);
      formData.append("quantity", quantity);
      formData.append("categoryId", categoryId);

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      navigate(`/products/${id}`);
    } catch (error) {
      console.log(error);
      alert("Neizdevās saglabāt izmaiņas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 pb-28">
      <button
        onClick={() => navigate(`/products/${id}`)}
        className="text-[#7b736d] mb-4"
      >
        ← Atpakaļ
      </button>

      <h1 className="text-3xl text-[#3f3a36]">
        Edit Product
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Rediģē produkta informāciju
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-4"
      >
        {currentImage && (
          <div>
            <img
              src={`${import.meta.env.VITE_API_URL}${currentImage}`}
              alt="Current product"
              className="w-full h-48 object-cover rounded-2xl"
            />
          </div>
        )}

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Produkta nosaukums
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Apraksts
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none h-32 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Cena (€)
          </label>

          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Pašizmaksa (€)
          </label>

          <input
            type="number"
            step="0.01"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Daudzums
          </label>

          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Kategorija
          </label>

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
          >
            <option value="">
              Bez kategorijas
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Jauna produkta bilde
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#8f9d6a] text-white rounded-2xl py-4 disabled:opacity-50"
        >
          {loading
            ? "Saglabā..."
            : "Saglabāt izmaiņas"}
        </button>
      </form>
    </div>
  );
}

export default EditProductPage;