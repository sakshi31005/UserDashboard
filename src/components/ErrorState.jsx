function ErrorState({ error, retry }) {
  return (
    <div className="rounded-xl bg-red-50 p-8 text-center">
      <h2 className="text-xl font-bold text-red-600">
        Something went wrong
      </h2>

      <p className="mt-2 text-red-500">
        {error}
      </p>

      <button
        onClick={retry}
        className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
      >
        Retry
      </button>
    </div>
  );
}

export default ErrorState;