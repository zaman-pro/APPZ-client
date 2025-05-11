import React from "react";
import formatNumber from "../utils/formatNumber";
import StarRating from "./StarRating";
import { Link } from "react-router";

const AppCard = ({ app, isSlider }) => {
  const { id, banner, name, thumbnail, developer, rating, downloads } = app;

  return (
    <Link to={`/app/details/${id}`}>
      <div
        className={`min-w-[250px] md:min-w-0 flex-shrink-0 p-2 md:p-4 rounded-lg lg:min-w-[400px] hover:bg-accent/10 ${
          isSlider ? "bg-secondary/10" : "bg-white md:min-w-[400px]"
        }`}
      >
        <img
          src={banner}
          alt={name}
          className={`w-full ${
            isSlider ? "md:h-70 mb-2" : "h-40 hidden"
          } object-cover rounded-lg md:flex`}
        />
        <div className="flex items-center gap-4 md:mt-4">
          <img
            className="w-16 h-16 rounded-xl shadow-md md:shadow-lg/20"
            src={thumbnail}
            alt=""
          />
          <div>
            <h3 className="text-lg font-medium text-primary">{name}</h3>
            <p className="text-sm text-accent">{developer}</p>

            <StarRating rating={rating} />
          </div>
          <div className="ml-auto">
            <p className="text-sm text-accent/80 font-semibold md:pr-5">
              {formatNumber(downloads)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
