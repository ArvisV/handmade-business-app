import { MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProductCard({
  image,
  title,
  price,
  stock,
  id,
}) {

  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/${id}`)}
      className="bg-white rounded-2xl p-3 cursor-pointer flex gap-3 items-center"
    >

      {image ? (
        <img
          src={image}
          alt={title}
          className="w-16 h-16 rounded-xl object-cover"
        />
      ) : (
        <div className="w-16 h-16 rounded-xl bg-[#ece6dc] flex items-center justify-center text-xs text-[#7b736d]">
          Nav
          <br />
          bildes
        </div>       
       )}

      <div className="flex-1">

        <h3 className="text-[#3f3a36] text-sm font-medium">
          {title}
        </h3>

        <p className="text-[#7b736d] text-sm mt-1">
          €{price}
        </p>

        <p className="text-[#a0958a] text-xs mt-1">
          Noliktavā: {stock}
        </p>

      </div>

      <button className="text-[#b0a79d]">
        <MoreHorizontal size={18} />
      </button>

    </div>
  );
}

export default ProductCard;