import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


function ProductDetailsPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(false);

  const [showSaleModal, setShowSaleModal] = useState(false);

  const [saleQuantity, setSaleQuantity] = useState(1);

  const [salePrice, setSalePrice] = useState("");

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

        setProduct(data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();

  }, [id]);

  
  const confirmSale = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}/sell`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            quantity: Number(saleQuantity),
            price: Number(salePrice),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setProduct(data);

      setShowSaleModal(false);

    } catch (error) {

      console.log(error);

      alert("Kļūda saglabājot pārdošanu");
    }
  };

  const handleArchive = async () => {

    const confirmed = window.confirm(
      "Vai tiešām vēlies arhivēt šo produktu?"
    );

    if (!confirmed) {
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}/archive`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Archive failed");
      }

      navigate("/products");

    } catch (error) {

      console.log(error);

      alert("Neizdevās arhivēt produktu");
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

    const token = localStorage.getItem("token");

    await fetch(
      `${import.meta.env.VITE_API_URL}/api/products/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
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

  const profitPerUnit =
    Number(salePrice || 0) -
    Number(product?.costPrice || 0);

  const totalProfit =
    profitPerUnit *
    Number(saleQuantity || 0);

  const productProfit =
    Number(product.price || 0) -
    Number(product.costPrice || 0);

  const inventoryValue =
    Number(product.costPrice || 0) *
    Number(product.quantity || 0);

  const potentialProfit =
    productProfit *
    Number(product.quantity || 0);

  return (
    <div className="p-5 pb-32">

      <button
        onClick={() => navigate("/products")}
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
            Pašizmaksa
          </p>

          <h2 className="text-2xl">
            €{Number(product.costPrice || 0).toFixed(2)}
          </h2>

        </div>

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
             Peļņa no 1 gab.
          </p>

          <h2 className="text-2xl text-[#8f9d6a]">
            €{productProfit.toFixed(2)}
          </h2>

        </div>

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
            Ieguldīts noliktavā
          </p>

          <h2 className="text-2xl">
            €{inventoryValue.toFixed(2)}
          </h2>

        </div>

        <div className="bg-white rounded-2xl p-4">

          <p className="text-sm text-[#7b736d]">
            Potenciālā peļņa
          </p>

          <h2 className="text-2xl text-[#8f9d6a]">
            €{potentialProfit.toFixed(2)}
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
          onClick={() => {
            setSalePrice(product.price);
            setSaleQuantity(1);
            setShowSaleModal(true);
          }}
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
          onClick={handleArchive}
          className="w-full bg-red-500 text-white rounded-2xl py-4 mt-8"
          >
            Arhivēt produktu
        </button>

      </div>
      {showSaleModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-5 z-50">

          <div className="bg-white rounded-3xl p-5 w-full max-w-sm">

            <h2 className="text-xl text-[#3f3a36] font-medium">
              Pārdot produktu
            </h2>

            <p className="text-sm text-[#7b736d] mt-1">
              {product.title}
            </p>

            <div className="mt-5">

              <label className="block text-sm text-[#7b736d] mb-2">
                Cena (€)
              </label>

              <input
                type="number"
                value={salePrice}
                onChange={(e) =>
                  setSalePrice(e.target.value)
                }
                className="w-full border border-[#ece6dc] rounded-2xl px-4 py-3"
              />

            </div>

            <div className="mt-4">

              <label className="block text-sm text-[#7b736d] mb-2">
                Daudzums
              </label>

              <input
                type="number"
                min="1"
                value={saleQuantity}
                onChange={(e) =>
                  setSaleQuantity(e.target.value)
                }
                className="w-full border border-[#ece6dc] rounded-2xl px-4 py-3"
              />

            </div>

            <div className="mt-4 bg-[#f8f5f0] rounded-2xl p-3">

              <p className="text-sm text-[#7b736d]">
                Kopā
              </p>

              <div className="mt-3 bg-[#f8f5f0] rounded-2xl p-3">

                <div className="flex justify-between">
                  <span className="text-sm text-[#7b736d]">
                    Pašizmaksa
                  </span>

                  <span className="text-sm text-[#3f3a36]">
                    €
                    {(
                      Number(product.costPrice || 0) *
                      Number(saleQuantity || 0)
                    ).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between mt-2">
                  <span className="text-sm text-[#7b736d]">
                    Peļņa par gab.
                  </span>

                  <span className="text-sm text-[#3f3a36]">
                    €{profitPerUnit.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between mt-2">
                  <span className="font-medium text-[#3f3a36]">
                    Kopējā peļņa
                  </span>

                  <span className="font-medium text-[#8f9d6a]">
                    €{totalProfit.toFixed(2)}
                  </span>
                </div>

              </div>

              <p className="text-xl text-[#3f3a36] font-medium">
                €
                {(
                  Number(salePrice || 0) *
                  Number(saleQuantity || 0)
                ).toFixed(2)}
              </p>

            </div>

            <div className="flex gap-3 mt-5">

              <button
                onClick={() => setShowSaleModal(false)}
                className="flex-1 bg-white border border-[#d8d1c7] rounded-2xl py-3"
              >
                Atcelt
              </button>

              <button
                onClick={confirmSale}
                className="flex-1 bg-[#8f9d6a] text-white rounded-2xl py-3"
              >
                Apstiprināt
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default ProductDetailsPage;