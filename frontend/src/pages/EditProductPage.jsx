import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProductPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [loading, setLoading] = useState(false);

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

      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();

  }, [id]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title,
            description,
            price,
            quantity,
          }),
        }
      );

      navigate(`/products/${id}`);

    } catch (error) {

      console.log(error);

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