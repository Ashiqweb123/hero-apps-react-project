import React from "react";
import { Link } from "react-router";

const SingleApp = ({ app }) => {
  // console.log(app);
  const { title, image, id, downloads, ratingAvg } = app;
  return (
    <div>
      <Link to={`/appDetails/${id}`}>
        <div className="card bg-base-100 border shadow-sm">
          <figure className="h-48 overflow-hidden">
            <img className="w-full object-cover" src={image} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{title}</h2>

            <div className="card-actions flex justify-between">
              <div className="badge badge-secondary">
                DownLoads: {downloads}
              </div>
              <div className="badge badge-secondary">Rating: {ratingAvg}</div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SingleApp;
