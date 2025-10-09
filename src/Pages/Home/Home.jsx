import React from "react";

const Home = () => {
  return (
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
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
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
            className="max-w-2xs md:max-w-full rounded-lg shadow-2xl my-4"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
