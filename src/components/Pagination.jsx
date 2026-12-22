import React from 'react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center space-x-2 mt-14 mb-16">
      {/* First & Prev */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="px-2 py-1 text-gray-600 disabled:text-gray-300 hover:text-[#FF6600] font-bold"
      >
        &laquo;
      </button>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-2 py-1 text-gray-600 disabled:text-gray-300 hover:text-[#FF6600] font-bold"
      >
        &lsaquo;
      </button>

      {/* Page Numbers */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
            page === currentPage
              ? 'bg-[#FF6600] text-white'
              : 'text-gray-700 hover:bg-orange-50 hover:text-[#FF6600]'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next & Last */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-2 py-1 text-gray-600 disabled:text-gray-300 hover:text-[#FF6600] font-bold"
      >
        &rsaquo;
      </button>
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="px-2 py-1 text-gray-600 disabled:text-gray-300 hover:text-[#FF6600] font-bold"
      >
        &raquo;
      </button>
    </div>
  );
}