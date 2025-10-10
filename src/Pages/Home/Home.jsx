import React from "react";
import { Link, useLoaderData } from "react-router";
import SingleCard from "../SingleCard/SingleCard";

const Home = () => {
  const data = useLoaderData();
  const homeData = data.slice(0, 8);
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">
              We Build{" "}
              <span className="font-extrabold text-3xl md:text-6xl  text-blue-500">
                Productive
              </span>{" "}
              Application
            </h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
            <div className="flex flex-col md:flex-row gap-7 justify-center items-center">
              <a
                href="https://play.google.com/store/games?hl=en"
                target="_blank"
                className="btn btn-primary"
              >
                Google PlayStore
              </a>

              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                className="btn btn-primary"
              >
                App Store
              </a>
            </div>
            <img
              src="/public/banner.jpg"
              className="w-full md:w-full rounded-lg shadow-2xl my-4 object-cover"
            />
          </div>
        </div>
      </div>
      {/* states section */}
      <div>
        <h2 className="text-center font bold text-5xl">
          Trusted by <span className="text-blue-400 font-bold">Millions</span>,
          Built for You
        </h2>

        <div className="p-4 my-3 grid grid-cols-1 md:grid-cols-3 place-items-center min-h-4 gap-6">
          <div className=" text-center p-6  my-5">
            <h4 className="text-2xl">Total Downloads</h4>
            <h2 className="text-6xl font-bold">29.6M</h2>
            <p className="font-light">21% more than last month</p>
          </div>
          <div className=" text-center p-6">
            <h4 className="text-2xl">Total Reviews</h4>
            <h2 className="text-6xl font-bold">906K</h2>
            <p className="font-light">46% more than last month</p>
          </div>
          <div className=" text-center p-6">
            <h4 className="text-2xl">Active Apps</h4>
            <h2 className="text-6xl font-bold">132+</h2>
            <p className="font-light">31 more will Launch</p>
          </div>
        </div>
      </div>
      {/* states section */}

      {/* Tranding-Apps */}
      <div>
        <h2 className="text-center font bold text-5xl">Trending Apps</h2>
        <p className="text-gray-400 text-2xl text-center my-3">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-6 w-3/4 mx-auto">
        {homeData.map((singledata) => (
          <SingleCard key={singledata.id} singledata={singledata}></SingleCard>
        ))}
      </div>
      <div className="w-3/4 mx-auto">
        <Link to="/apps" className="btn btn-info my-3 text-white ">
          Show All
        </Link>
      </div>
      {/* Tranding-Apps */}
    </div>
  );
};

export default Home;
