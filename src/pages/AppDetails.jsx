import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const AppDetails = () => {
  const appsData = useLoaderData();
  const { id } = useParams();
  const [app, setApp] = useState({});

  // console.log(appsData, id, app);

  useEffect(() => {
    const appDetails = appsData.find((app) => app.id == id);
    setApp(appDetails);
  }, [id, appsData]);
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">
      {/* left section */}
      <div className="flex items-start gap-4">
        {/* app icon */}
        <img
          src={app.thumbnail}
          alt={app.name}
          className="w-24 h-24 rounded-3xl shadow-md"
        />

        {/* app details */}
        <div>
          <h1 className="text-3xl font-semibold">{app.name}</h1>
          <p className="text-green-700 font-medium">{app.developer}</p>
          <p className="text-gray-500 text-sm">{app.purchases}</p>

          <div className="flex gap-6 mt-2 text-sm text-gray-700">
            <div>
              <p className="font-semibold">{app.rating}★</p>
              <p className="text-xs text-gray-500">
                {app.reviews?.length || 0} <span>reviews</span>
              </p>
            </div>
            {/* <div className="divider divider-horizontal"></div> */}
            <div>
              <p className="font-semibold">{app.downloads}+</p>
              <p className="text-xs text-gray-500">Downloads</p>
            </div>
            {/* <div className="divider divider-horizontal"></div> */}
            <div>
              <p className="font-semibold">{app.ageRating}</p>
              <p className="text-xs text-gray-500">Rated for</p>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-0 flex flex-col items-center gap-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium">
            Install on more devices
          </button>
          <button className="text-green-600 hover:underline text-sm">
            Share
          </button>
          <p className="text-xs text-gray-500 mt-1">
            This app is available for your device
          </p>
        </div>
      </div>

      {/* right section */}
      <div className="hidden">
        <img src={app.banner} alt="" />
      </div>
    </div>
  );
};

export default AppDetails;
