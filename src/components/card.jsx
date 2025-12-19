import { useContext } from "react";
import MyContext from "../stores/provider";

function Card({ name = "Titolo", src }) {
  const imageSrc =
    src || "https://via.placeholder.com/256x160?text=No+Image";

  const { count } = useContext(MyContext); // ✅ hook in alto

  return (
    <div>
      <p>{count}</p>
    <div className="bg-white rounded-lg shadow-md overflow-hidden w-64 hover:scale-105 transition">
      <img
        src={imageSrc}
        alt={name}
        className="w-full h-40 object-cover"
      />

      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-800">
          {name}
        </h3>

       
      </div>
    </div>
    </div>
  );
}

export default Card;
