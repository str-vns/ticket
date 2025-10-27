interface paginationProps {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

export const Pagination = ({
  totalPages,
  currentPage,
  setCurrentPage,
}: paginationProps) => {
  const handleClickPagination = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="join">
      <button
        className="join-item btn"
        disabled={currentPage === 1}
        onClick={() => handleClickPagination(currentPage - 1)}
      >
        Previous page
      </button>

      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleClickPagination(index + 1)}
          className={`join-item btn ${
            currentPage === index + 1 ? "btn-active bg-red-100 text-black " : ""
          }`}
          disabled={currentPage === index + 1}
        >
          {index + 1}
        </button>
      ))}
      <button
        className="join-item btn "
        disabled={currentPage === totalPages}
        onClick={() => handleClickPagination(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
