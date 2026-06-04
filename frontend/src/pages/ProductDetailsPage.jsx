import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function ProductDetailsPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/${id}`
        );

        const data = await response.json();

        setProduct(data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();

  }, [id]);



  const sellProduct = async () => {

    try {

      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}/sell`,
        {
          method: "PATCH",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setProduct(data);

    } catch (error) {

      console.log(error);

      alert("Kļūda pārdodot produktu");

    } finally {

      setLoading(false);
    }
  };

  const handleDelete = async () => {

  const confirmed = window.confirm(
    "Vai tiešām vēlies dzēst šo produktu?"
  );

  if (!confirmed) {
    return;
  }

  try {

    await fetch(
      `${import.meta.env.VITE_API_URL}/api/products/${id}`,
      {
        method: "DELETE",
      }
    );

    navigate("/products");

  } catch (error) {

    console.log(error);

    alert("Neizdevās dzēst produktu");
  }
};



  if (!product) {
    return (
      <div className="p-5">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-5 pb-32">

      <button
        onClick={() => navigate(-1)}
        className="text-[#7b736d] mb-4"
      >
         ← Atpakaļ
      </button>

      <div className="mb-6">
        {product.imageUrl ? (
          <img
            src={`${import.meta.env.VITE_API_URL}${product.imageUrl}`}
            alt={product.title}
            className="w-full h-72 object-cover rounded-3xl"
          />
        ) : (
          <div className="w-full h-72 bg-[#ece6dc] rounded-3xl flex items-center justify-center text-[#7b736d]">
            Nav pievienota bilde
          </div>
        )}
      </div>

      <h1 className="text-3xl text-[#3f3a36]">
        {product.title}
      </h1>

      <p className="mt-2 text-[#7b736d]">
        {product.description}
      </p>

      <div className="mt-6 space-y-3">

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
            Cena
          </p>

          <h2 className="text-2xl">
            €{product.price}
          </h2>

        </div>

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
            Noliktavā
          </p>

          <h2 className="text-2xl">
            {product.quantity}
          </h2>

        </div>

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
            Kategorija
          </p>

          <h2 className="text-xl">
            {product.category?.name || "Nav norādīta"}
          </h2>

        </div>

        <button
          onClick={sellProduct}
          disabled={loading}
          className="w-full bg-[#8f9d6a] text-white rounded-2xl py-4 mt-5 disabled:opacity-50"
        >

          {loading
            ? "Saglabā..."
            : "Atzīmē kā pārdotu"}

        </button>

        <button
          onClick={() => navigate(`/products/${id}/edit`)}
          className="w-full bg-white border border-[#d8d1c7] text-[#3f3a36] rounded-2xl py-4 mt-3"
        >
          Edit Product
        </button>

        <button
          onClick={handleDelete}
          className="w-full bg-red-500 text-white rounded-2xl py-4 mt-8"
          >
            Dzēst produktu
        </button>

      </div>

    </div>
  );
}

export default ProductDetailsPage;