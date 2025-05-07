import React from "react";
import { useLoaderData } from "react-router";

const Home = () => {
  const appsData = useLoaderData();
  console.log(appsData);
  return (
    <div>
      {appsData.map((app) => (
        <h1 key={app.id}>{app.name}</h1>
      ))}
    </div>
  );
};

export default Home;
