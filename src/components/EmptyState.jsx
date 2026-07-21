function EmptyState() {
  return (
    <div className="rounded-xl bg-white p-10 text-center shadow">
      <h2 className="text-xl font-bold text-gray-700">
        No users found
      </h2>

      <p className="mt-2 text-gray-500">
        Try changing your search or filters.
      </p>
    </div>
  );
}

export default EmptyState;