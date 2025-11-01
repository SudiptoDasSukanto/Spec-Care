import PropTypes from 'prop-types';

const Pagination = ({ currentPage, totalPages, setPageNumber, mainColor = '#17784b' }) => {
  const renderPageNumbers = () => {
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setPageNumber(i)}
          style={{
            backgroundColor: i === currentPage ? mainColor : 'white',
            color: i === currentPage ? 'white' : mainColor,
            borderColor: mainColor,
          }}
          className={`px-3 py-1 border rounded-md hover:bg-blue-100`}
        >
          {i}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="flex justify-center items-center space-x-2 mt-4">
      <button
        onClick={() => setPageNumber((prev) => prev - 1)}
        style={{
          borderColor: mainColor,
          color: mainColor,
        }}
        className="px-3 py-1 border rounded-md bg-white hover:bg-blue-100"
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <div className="flex space-x-1">{renderPageNumbers()}</div>

      <button
        onClick={() => setPageNumber((prev) => prev + 1)}
        style={{
          borderColor: mainColor,
          color: mainColor,
        }}
        className="px-3 py-1 border rounded-md bg-white hover:bg-blue-100"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  setPageNumber: PropTypes.func.isRequired,
  mainColor: PropTypes.string,
};
