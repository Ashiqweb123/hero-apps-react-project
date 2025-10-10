import React, { useEffect, useState } from "react";
// import { useLoaderData } from "react-router;
import { getInstall } from "../../utily/addDb";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLoaderData } from "react-router";
// import { useLoaderData } from "react-router";

const Install = () => {
  const allApps = useLoaderData();
  console.log(allApps);
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("high");

  useEffect(() => {
    const installedIds = getInstall().map((id) => parseInt(id));
    const filteredApps = allApps.filter((app) => installedIds.includes(app.id));
    if (sortOrder === "high") {
      filteredApps.sort((a, b) => b.ratingAvg - a.ratingAvg);
    } else {
      filteredApps.sort((a, b) => a.ratingAvg - b.ratingAvg);
    }
    setInstalledApps(filteredApps);
  }, [sortOrder]);

  return (
    <div>
      <div className="">
        {allApps.map((app) => console.log(app.ratingAvg))}
        <select
          className="border px-3 py-2 rounded"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="high">High to Low</option>
          <option value="low">Low to High</option>
        </select>
      </div>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">
          ({installedApps.length}) Installed Apps
        </h1>
        {installedApps.length === 0 ? (
          <p className="text-gray-500">No apps 😢</p>
        ) : (
          <div className="">
            {installedApps.map((app) => (
              <div key={app.id} className="card p-4 shadow-md">
                <img src={app.image} alt="" className="w-24 h-24 rounded-lg" />
                <h2 className="text-xl font-semibold mt-3">{app.title}</h2>
                <p className="text-gray-500">{app.companyName}</p>
                <p className="text-gray-500">{app.ratingAvg}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Install;
