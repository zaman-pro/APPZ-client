import React from "react";
import { useLoaderData } from "react-router";
import AppCategory from "../components/AppCategory";
import Slider from "../components/Slider/Slider";
import "../components/Slider/slider.css";

const getCategoryApps = (data, categoryName) => {
  return data.filter((app) => app.category === categoryName).slice(0, 16);
};

const getTrendingApps = (data) => {
  return [...data]
    .sort((a, b) => {
      if (b.downloads === a.downloads) {
        return b.rating - a.rating;
      }
      return b.downloads - a.downloads;
    })
    .slice(0, 4);
};
const getSuggestedApps = (data) => {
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

  const trendingApps = getTrendingApps(appsData);
  const educationApps = getCategoryApps(appsData, "Education");
  const gamingApps = getCategoryApps(appsData, "Gaming");
  const productivityApps = getCategoryApps(appsData, "Productivity");
  const suggestedApps = getSuggestedApps(appsData);

  return (
    <div className="p-4 space-y-5 md:space-y-10 lg:px-28">
      <Slider suggestedApps={suggestedApps}></Slider>
      <AppCategory title="Trending Apps" apps={trendingApps} />

      <AppCategory title="Education Apps" apps={educationApps} />
      <AppCategory title="Gaming Apps" apps={gamingApps} />
      <AppCategory title="Productivity Apps" apps={productivityApps} />
      <AppCategory title="Productivity Apps" apps={suggestedApps} />
    </div>
  );
};

export default Home;
