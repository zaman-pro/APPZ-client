import React from "react";
import formatNumber from "../utils/formatNumber";
import { FaStar } from "react-icons/fa6";
import StarRating from "./StarRating";

const AppCard = ({ app }) => {
  const { banner, name, thumbnail, developer, rating, downloads } = app;
  return (
    <div className="min-w-[250px] md:min-w-0 flex-shrink-0 p-4 rounded-lg bg-white lg:min-w-[400px] hover:bg-base-300">
      <img
        src={banner}
        alt={name}
        className="w-full h-40 object-cover rounded-lg hidden md:flex"
      />
      <div className="flex items-center gap-4 md:mt-4">
        <img className="w-16 h-16 rounded-xl" src={thumbnail} alt="" />
        <div>
          <h3 className="text-lg font-medium text-primary">{name}</h3>
          <p className="text-sm text-accent">{developer}</p>
          {/* <p className="text-sm text-yellow-500"> {rating}</p> */}

          <StarRating rating={rating} />
        </div>
        <div className="ml-auto">
          <p className="text-sm text-accent font-medium">
            {formatNumber(downloads)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
