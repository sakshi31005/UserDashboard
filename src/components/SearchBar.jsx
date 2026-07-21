function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name, username, email or company or anything u want ..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
    />
  );
}

export default SearchBar;