export default function UserSearch({
  search,
  setSearch,
  onlyWithCompany,
  setOnlyWithCompany,
}) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50 p-4 rounded-xl shadow-sm">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users (case sensitive)..."
        className="w-full md:w-2/3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <label className="flex items-center gap-2 text-gray-700">
        <input
          type="checkbox"
          checked={onlyWithCompany}
          onChange={(e) => setOnlyWithCompany(e.target.checked)}
          className="h-4 w-4 accent-blue-500"
        />
        Show only users with Group company
      </label>
    </div>
  );
}
