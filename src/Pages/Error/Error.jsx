import React from "react";

const Error = () => {
  return (
    <div className="flex justify-center items-center flex-col my-3 w-3/4 mx-auto">
      <h2 className="text-center font-bold text-5xl my-3">
        404 page not found
      </h2>
      <img src="/public/404.jpg" alt="" />
    </div>
  );
};

export default Error;
