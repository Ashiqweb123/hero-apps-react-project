import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const SingleRating = ({ singleRating }) => {
  console.log(singleRating);

  return (
    <div className="w-full md:w-2/3 mx-auto my-8">
      <h2 className="text-center text-3xl font-semibold my-4">
        Apps Rating Chart
      </h2>

      <ResponsiveContainer width="90%" height={300}>
        <BarChart data={singleRating}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="count"
            fill="#4f46e5"
            barSize={40}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SingleRating;
