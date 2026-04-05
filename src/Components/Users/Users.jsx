import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import UserSearch from '../UserModel/UserSearch'
import ErrorPage from "../common/ErrorPage";
import UserCard from "./UserCard";

export default function Users() {
  const getUsers = async () => {
    const { data } = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    return data;
  };

  const { data, isLoading, isError, error,refetch } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    refetchOnWindowFocus: false,
  });

  const [search, setSearch] = useState("");
  const [onlyWithCompany, setOnlyWithCompany] = useState(false);
  const [sortOrder, setSortOrder] = useState("A-Z"); 

  const filteredUsers = useMemo(() => {
    if (!data) return [];

    const filtered = data.filter((user) => {
      const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase());
      const hasCompany = onlyWithCompany ? user?.company?.name?.includes('Group') : true;
      return matchesSearch && hasCompany;
    });

    return filtered.sort((a, b) => {
      if (sortOrder === "A-Z") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
  }, [data, search, onlyWithCompany, sortOrder]);

  if (isLoading) {
    return (
      <div className="flex justify-center mt-20">
        <FaSpinner className="animate-spin text-blue-500" size={30} />
      </div>
    );
  }

  if (isError) {
    return <ErrorPage errorMessage={error?.message} onRetry={refetch} />
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <UserSearch
        search={search}
        setSearch={setSearch}
        onlyWithCompany={onlyWithCompany}
        setOnlyWithCompany={setOnlyWithCompany}
      />

      <div className="mt-4">
        <label className="mr-2 font-medium">Sort:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded-md p-1"
        >
          <option value="A-Z">A → Z</option>
          <option value="Z-A">Z → A</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {filteredUsers.map((user) => (
          <Link to={`/users/${user.id}`} key={user.id}>
            <UserCard user={user}/>
          </Link>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No users match your search.
        </p>
      )}
    </div>
  );
}