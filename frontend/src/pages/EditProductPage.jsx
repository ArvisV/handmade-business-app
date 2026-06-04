import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProductPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/${id}`
        );

        const data = await response.json();

        setTitle(data.title || "");
        setDescription(data.description || "");
        setPrice(data.price || "");
        setQuantity(data.quantity || "");
        setCategoryId(data.categoryId || "");
        setCurrentImage(data.imageUrl || "");

      } catch (error) {
        console.log(error);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/categories`
        );

        const data = await response.json();

        setCategories(data);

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

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("quantity", quantity);
    formData.append("categoryId", categoryId);

    if (image) {
      formData.append("image", image);
    }

    await fetch(
      `${import.meta.env.VITE_API_URL}/api/products/${id}`,
      {
        method: "PUT",
        body: formData,
      }
    );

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
        onClick={() => navigate(-1)}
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

        <input
          type="text"
          placeholder="Produkta nosaukums"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-white rounded-2xl px-4 py-4 outline-none"
        />

        <textarea
          placeholder="Apraksts"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-white rounded-2xl px-4 py-4 outline-none h-32 resize-none"
        />

        <input
          type="number"
          placeholder="Cena"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full bg-white rounded-2xl px-4 py-4 outline-none"
        />

        <input
          type="number"
          placeholder="Daudzums"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full bg-white rounded-2xl px-4 py-4 outline-none"
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full bg-white rounded-2xl px-4 py-4 outline-none"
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

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Jauna produkta bilde
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full bg-white rounded-2xl px-4 py-4"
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