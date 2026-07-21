function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <button
        onClick={() =>
          setCurrentPage((prevPage) => prevPage - 1)
        }
        disabled={currentPage === 1}
        className="rounded-lg bg-gray-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Previous
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`rounded-lg px-4 py-2 ${
              currentPage === index + 1
                ? "bg-indigo-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {index + 1}
          </button>
        ),
      )}

      <button
        onClick={() =>
          setCurrentPage((prevPage) => prevPage + 1)
        }
        disabled={currentPage === totalPages}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;