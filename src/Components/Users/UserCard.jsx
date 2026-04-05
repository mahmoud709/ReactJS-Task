import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <div className="bg-gray-50 rounded-md p-2 flex flex-col items-start">
      <h5 className="py-3 text-black font-medium">{user?.name}</h5>
      <p className="pb-3 text-sm font-medium">{user?.email}</p>
      {user?.company && <span>company name : {user?.company.name}</span>}
      <Link to={`/users/${user?.id}`} >
        <button className="bg-gray-400 cursor-pointer text-white rounded-md p-2 text-sm my-4">
          User Dataits
        </button>
      </Link>
    </div>
  );
}
