import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

import { IoMdBookmark, IoMdShare, IoMdStar } from "react-icons/io";
import formatNumber from "../utils/formatNumber";
import useTitle from "../utils/useTitle";

const AppDetails = () => {
  const appsData = useLoaderData();
  const { id } = useParams();
  const [app, setApp] = useState({});
  const [isInstalled, setIsInstalled] = useState(false);
  useTitle(`${app.name} - APPZ`);

  const handleInstall = () => {
    setIsInstalled(!isInstalled);
  };

  // console.log(appsData, id, app);

  useEffect(() => {
    const appDetails = appsData.find((app) => app.id == id);
    setApp(appDetails);
  }, [id, appsData]);
  return (
    <div className="max-w-6xl mx-auto bg-white md:px-12 2xl:px-72 min-w-screen px-3 mt-2">
      {/* banner */}
      <div className="md:hidden">
        <img
          className="w-full h-40 object-cover rounded-lg md:flex"
          src={app.banner}
          alt=""
        />
      </div>

      <div className="md:flex gap-5 md:flex-row-reverse md:justify-between md:items-center mt-4">
        {/* app icon md & lg */}
        <img
          src={app.thumbnail}
          alt={app.name}
          className="w-16 h-16 lg:w-61 md:w-44 lg:h-61 md:h-44 rounded-xl shadow-lg/20 hidden md:block"
        />

        {/* app details */}
        <div className="flex flex-col">
          {/* app details */}
          <div className=" flex gap-6">
            {/* app icon */}
            <img
              src={app.thumbnail}
              alt={app.name}
              className="w-18 h-18 rounded-xl shadow-lg/20 md:hidden"
            />
            <div className="">
              <h1 className="text-primary text-2xl md:text-4xl lg:text-6xl font-medium">
                {app.name}
              </h1>
              <p className="text-secondary/90 text-sm font-medium md:mt-8">
                {app.developer}
              </p>
              <p className="text-accent text-xs">In-app purchases</p>
            </div>
          </div>
          {/* app rating and dls */}
          <div className="flex gap-6 py-3 mt-4 mb-6 text-sm text-gray-700 md:justify-start justify-center">
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium flex items-center">
                {app.rating}
                <IoMdStar />
              </p>
              <p className="text-accent text-xs flex flex-col items-center">
                ({app.reviews?.length || 0})
              </p>
            </div>
            <div className="divider divider-horizontal m-0"></div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium">
                {formatNumber(app.downloads)}+
              </p>
              <p className="text-accent text-xs">Downloads</p>
            </div>
            <div className="divider divider-horizontal m-0"></div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium">{app.category}</p>
              <p className="text-accent text-xs flex items-center gap-1">
                Category
              </p>
            </div>
          </div>
          {/* install / uninstall button */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2 md:max-w-xs">
            <button
              onClick={handleInstall}
              className="bg-secondary hover:bg-[#e34216] text-white px-6 py-2 font-medium w-full rounded-full md:rounded-lg"
            >
              {isInstalled ? "Uninstall" : "Install"}
            </button>
            {isInstalled ? (
              <button className="text-secondary/90 hover:underline text-sm md:p-3 flex gap-1 items-center">
                <IoMdShare size={24} /> <span className="md:hidden">Share</span>
              </button>
            ) : (
              <button className="text-secondary/90 hover:underline text-sm md:p-3 flex gap-1 items-center">
                <IoMdBookmark size={24} />{" "}
                <span className="md:hidden">Wishlist</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
