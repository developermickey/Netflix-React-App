import React from "react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  // create visible range (limit 5 pages shown)
  const pageNumbers = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);

  for (let i = start; i <= end; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={`px-4 py-2 rounded-md ${
          page === 1
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-red-500 text-white"
        }`}
      >
        Prev
      </button>

      {start > 1 && <span>...</span>}
      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`px-4 py-2 rounded-md ${
            num === page ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          {num}
        </button>
      ))}
      {end < totalPages && <span>...</span>}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className={`px-4 py-2 rounded-md ${
          page === totalPages
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-red-500 text-white"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
