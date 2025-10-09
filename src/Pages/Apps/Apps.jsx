import React, { useState } from "react";
import { useLoaderData } from "react-router";
import SingleApp from "../SingleApp/SingleApp";
import NoApps from "../NoApps/NoApps";

const Apps = () => {
  const data = useLoaderData();
  console.log(data);
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const searchProduct = term
    ? data.filter((dt) => dt.title.toLowerCase().includes(term))
    : data;
  console.log(searchProduct);
  return (
    <div>
      <div>
        <h2 className="text-center font-bold text-4xl my-3">
          Our All Applications
        </h2>
        <p className="text-center text-xl text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
        <div className="flex justify-between items-center">
          <h2 className="text-3xl">
            <span className="text-3xl font-bold">({searchProduct.length})</span>{" "}
            Apps Found
          </h2>
          <div className="">
            <label className="border-4 px-3 mx-3 rounded-2xl">
              <input
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                type="search"
                name="search"
                placeholder="Enter your Apps"
              />
            </label>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-6 w-3/4 mx-auto">
        {searchProduct.length > 0 ? (
          searchProduct.map((app) => (
            <SingleApp key={app.id} app={app}></SingleApp>
          ))
        ) : (
          <NoApps></NoApps>
        )}
      </div>
    </div>
  );
};

export default Apps;
