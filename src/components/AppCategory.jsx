import React from "react";
import AppCard from "./AppCard";

const AppCategory = ({ title, apps }) => {
  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold md:mb-4 text-primary">{title}</h2>

      <div className="flex flex-col md:flex-row lg:justify-between md:gap-5 overflow-x-auto">
        {apps.map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </div>
    </div>
  );
};

export default AppCategory;
