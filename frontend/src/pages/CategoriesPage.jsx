import { useEffect, useState } from "react";

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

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

      setCategories(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await fetch(
        `${import.meta.env.VITE_API_URL}/api/categories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name,
          }),
        }
      );

      setName("");

      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Vai dzēst kategoriju?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/categories/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      fetchCategories();
    } catch (error) {
      console.log(error);
      alert("Neizdevās dzēst kategoriju");
    }
  };

  return (
    <div className="px-5 pt-6 pb-28">
      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Categories
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        Pārvaldi produktu kategorijas
      </p>

      <form
        onSubmit={handleCreate}
        className="mt-6 flex gap-2"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jauna kategorija"
          className="flex-1 bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none"
        />

        <button
          type="submit"
          className="bg-[#8c9a6d] text-white px-5 rounded-2xl"
        >
          +
        </button>
      </form>

      {loading && (
        <p className="mt-6 text-sm text-[#7b736d]">
          Loading...
        </p>
      )}

      <div className="mt-6 space-y-3">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-2xl p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-[#3f3a36] font-medium text-lg">
                {category.name}
              </p>

              <p
                className={`text-xs ${
                  category._count?.products > 0
                    ? "text-[#8c9a6d]"
                    : "text-[#7b736d]"
                }`}
              >
                {category._count?.products || 0} produkti
              </p>
            </div>

            <button
              onClick={() => handleDelete(category.id)}
              className="text-red-500"
            >
              Dzēst
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesPage;