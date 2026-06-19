import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function ProductsPage() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {

    const fetchProducts = async () => {
      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        setProducts(data);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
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

        setCategories(
          Array.isArray(data) ? data : []
        );

      } catch (error) {

        console.log(error);

        setCategories([]);
      }
    };

    fetchProducts();
    fetchCategories();

  }, []);

  const filteredProducts = products.filter((product) => {
  const matchesCategory =
    selectedCategory === "All" ||
    product.category?.name === selectedCategory;

  const matchesSearch =
    product.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    product.description
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});


  return (
    <div className="px-5 pt-6 pb-28">

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
          Products
        </h1>

        <p className="text-sm text-[#7b736d] mt-1">
          {products.length} produkti noliktavā
        </p>

        <div className="flex gap-2 mt-3">

          <button
            onClick={() => navigate("/categories")}
            className="bg-white border border-[#ece6dc] px-4 py-2 rounded-xl text-sm"
          >
            Pārvaldīt kategorijas
          </button>

          <button
            onClick={() => navigate("/products/archived")}
            className="bg-white border border-[#ece6dc] px-4 py-2 rounded-xl text-sm"
          >
            Arhīvs
          </button>

        </div>

      </div>

      {/* Search */}
      <div className="mb-4">

        <input
          type="text"
          placeholder="Meklēt produktus..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-[#ece6dc] rounded-2xl px-4 py-3 outline-none text-[#3f3a36]"
        />

      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5">

        <button
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap ${
            selectedCategory === "All"
              ? "bg-[#8c9a6d] text-white"
              : "bg-white text-[#3f3a36]"
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() =>
              setSelectedCategory(category.name)
            }
            className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap ${
              selectedCategory === category.name
                ? "bg-[#8c9a6d] text-white"
                : "bg-white text-[#3f3a36]"
            }`}
          >
            {category.name}
          </button>
        ))}

      </div>

      {/* Loading */}
      {loading && (
        <p className="text-sm text-[#7b736d]">
          Loading products...
        </p>
      )}

      {/* Products */}
      <div className="space-y-3">

        {filteredProducts.map((product) => (
          <ProductCard
            id={product.id}
            key={product.id}
            title={product.title}
            price={product.price}
            stock={product.quantity}
            image={
              product.imageUrl
                ? `${import.meta.env.VITE_API_URL}${product.imageUrl}`
                : null
            }
          />
        ))}

      </div>

    </div>
  );
}

export default ProductsPage;