import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function UserModel() {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const { data } = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`,
      );
      return data;
    },
  });
  console.log(data);
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <>
      <div className="flex  flex-col justify-center items-center min-h-screen">
        <h5 className="text-xl font-medium underline">User Datails : </h5>

        <div className="bg-white shadow-md hover:shadow-lg rounded-xl p-6 h-52 ">
          <h2 className="text-xl font-bold text-gray-800 py-4">
            City : {data?.address?.city}
          </h2>
          <p className="text-gray-600 py-2 text-lg">Phone {data?.phone}</p>
          <p className="text-sm text-gray-500 pb-2">
            Website : {data?.website}
          </p>
        </div>
      </div>
    </>
  );
}
