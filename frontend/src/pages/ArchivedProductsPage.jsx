import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ArchivedProductsPage() {


  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleRestore = async (id) => {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}/restore`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Restore failed");
      }

      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );

    } catch (error) {

      console.log(error);

      alert("Neizdevās atjaunot produktu");
    }
  };

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/archived`,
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

    fetchProducts();

  }, []);

  return (
    <div className="px-5 pt-6 pb-28">

      <button
        onClick={() => navigate("/products")}
        className="text-[#7b736d] text-sm mb-4"
      >
        ← Atpakaļ
      </button>

      <h1 className="text-3xl font-light tracking-tight text-[#3f3a36]">
        Arhīvs
      </h1>

      <p className="text-sm text-[#7b736d] mt-1">
        {products.length} arhivēti produkti
      </p>

      {loading && (
        <p className="mt-4 text-sm text-[#7b736d]">
          Loading...
        </p>
      )}

      <div className="space-y-3 mt-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white rounded-2xl p-4 border border-[#ece6dc]"
          >

            <div>
            

              {product.imageUrl && (
                <img
                  src={`${import.meta.env.VITE_API_URL}${product.imageUrl}`}
                  alt={product.title}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
              )}

              <h3 className="font-medium text-[#3f3a36] text-lg">
                {product.title}
              </h3>

              <p className="text-sm text-[#7b736d] mt-1">
                Kategorija: {product.category?.name || "Nav kategorijas"}
              </p>

              <p className="text-sm text-[#7b736d]">
                Atlikums: {product.quantity}
              </p>

              <p className="text-sm text-[#7b736d]">
                Arhivēts:
                {" "}
                {product.archivedAt
                  ? new Date(product.archivedAt)
                      .toLocaleDateString("lv-LV")
                  : "-"}
              </p>

            </div>

            <button
              onClick={() => handleRestore(product.id)}
              className="mt-4 w-full bg-[#8c9a6d] text-white py-3 rounded-xl"
            >
              Atjaunot produktu
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ArchivedProductsPage;