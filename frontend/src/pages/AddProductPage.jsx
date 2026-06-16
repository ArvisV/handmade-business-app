import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProductPage() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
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

        if (!response.ok) {
          console.log(data);
          return;
        }

        setCategories(data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("costPrice", costPrice);
      formData.append("quantity", quantity);

      if (categoryId) {
        formData.append("categoryId", categoryId);
      }

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data);
        alert(data.message || "Kļūda pievienojot produktu");
        return;
      }

      navigate("/products");

    } catch (error) {
      console.log(error);
      alert("Kļūda pievienojot produktu");
    }
  };

  return (
    <div className="px-5 pt-6 pb-28">

      <div className="mb-6">
        <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
          Add Product
        </h1>

        <p className="text-sm text-[#7b736d] mt-1">
          Pievieno jaunu produktu katalogam
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Produkta nosaukums
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Piemēram: Lina soma"
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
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
            placeholder="25.00"
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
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
            placeholder="10.00"
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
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
            placeholder="10"
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Kategorija
          </label>

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
          >
            <option value="">
              Izvēlies kategoriju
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
            Apraksts
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Īss produkta apraksts..."
            rows="4"
            className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36] resize-none"
          />
        </div>

        <div>
          <label className="block text-sm text-[#7b736d] mb-2">
            Produkta bilde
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
          className="w-full bg-[#8c9a6d] text-white py-4 rounded-2xl text-sm shadow-sm"
        >
          Pievienot produktu
        </button>

      </form>

    </div>
  );
}

export default AddProductPage;