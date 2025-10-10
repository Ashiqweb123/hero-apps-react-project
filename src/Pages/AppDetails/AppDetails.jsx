import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import SingleRating from "../SingleRating/SingleRating";
import { ToastContainer, toast } from "react-toastify";

const AppDetails = () => {
  const [installed, setInstalled] = useState(false);
  const { id } = useParams();
  const singleAppData = useLoaderData();
  const appIdNum = Number(id);
  const singleApp = singleAppData.find((app) => app.id === appIdNum);
  console.log(singleApp);
  const handleInstall = () => {
    setInstalled(true);
    toast("Your APP is Installed");
  };

  const {
    image,
    title,
    ratingAvg,
    downloads,
    reviews,
    size,
    companyName,
    description,
  } = singleApp;
  return (
    <div>
      <div className="w-2/3 mx-auto my-3 py-5 px-7">
        <div className="card card-side bg-base-100 w-full shadow-sm flex flex-col md:flex-row items-center justify-center gap-6 py-7">
          <div>
            <figure className="">
              <img
                className=" rounded-lg shadow-2xl my-4"
                src={image}
                alt="Movie"
              />
            </figure>
          </div>
          <div>
            <h2 className="text-3xl font-bold">{title}</h2>
            <p className="text-xl font-light text-gray-400">
              Developed by : {companyName}.
            </p>
            <div className="flex w-full flex-col">
              <div className="divider"></div>
            </div>
            <div className="flex justify-center item-center gap-3 my-5">
              <h2 className="font-medium text-gray-500">
                Downloads: <br /> {downloads}
              </h2>

              <h2 className="font-medium text-gray-500">
                Rating : <br /> {ratingAvg}
              </h2>

              <h2 className="font-medium text-gray-500">
                Reviewes: <br />
                {reviews}
              </h2>
            </div>
            <div className="card-actions justify-end">
              <button
                onClick={handleInstall}
                className={`btn btn-primary mx-auto w-48 px-3 py-4 transition-all duration-300 ${
                  installed ? "cursor-not-allowed" : ""
                }`}
              >
                {installed ? "Installed" : `Install (Size: ${size}MB)`}
              </button>
              <ToastContainer />
            </div>
          </div>
        </div>
      </div>
      <div>
        <SingleRating singleRating={singleApp.ratings} />
      </div>

      <div className="my-3 mx-3">
        <h2 className="font-bold text-3xl my-4">DesCription</h2>
        <p className="text-gray-500 font-light text-2xl">{description}</p>
        <p className="text-gray-500 font-light text-2xl">{description}</p>
        <p className="text-gray-500 font-light text-2xl">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
