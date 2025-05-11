import React from "react";
import { useLoaderData } from "react-router";
import AppCategory from "../components/AppCategory";
import Slider from "../components/Slider/Slider";
import "../components/Slider/slider.css";
import useTitle from "../utils/useTitle";

const getCategoryApps = (data, categoryName) => {
  return data.filter((app) => app.category === categoryName).slice(0, 16);
};

const getpromotionsApps = (data) => {
  return [...data]
    .sort((a, b) => {
      if (b.downloads === a.downloads) {
        return b.rating - a.rating;
      }
      return b.downloads - a.downloads;
    })
    .slice(0, 4);
};
const getTrendingApps = (data) => {
  return [...data]
    .sort((a, b) => {
      if (b.rating === a.rating) {
        return b.downloads - a.downloads;
      }
      return b.rating - a.rating;
    })
    .slice(0, 4);
};

const Home = () => {
  const appsData = useLoaderData();
  useTitle("Home - APPZ");

  const trendingApps = getTrendingApps(appsData);
  const educationApps = getCategoryApps(appsData, "Education");
  const gamingApps = getCategoryApps(appsData, "Gaming");
  const productivityApps = getCategoryApps(appsData, "Productivity");
  const promotionsApps = getpromotionsApps(appsData);

  return (
    <div className="p-4 space-y-5 md:space-y-10 lg:px-28">
      <Slider title="Promotions" promotionsApps={promotionsApps}></Slider>
      <AppCategory title="Trending" apps={trendingApps} />
      <AppCategory title="Productivity" apps={productivityApps} />
      <AppCategory title="Education" apps={educationApps} />
      <AppCategory title="Gaming" apps={gamingApps} />
      <AppCategory title="Suggested for you" apps={promotionsApps} />
    </div>
  );
};

export default Home;
