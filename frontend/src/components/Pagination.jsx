import React from "react";

const Pagination = ({ currentPage, totalPages, setPage }) => {
  return (
    <div>
      <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
        Previous
      </button>
      <span>{currentPage} / {totalPages}</span>
      <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
