import styles from "./Pagination.module.css";

// 모를경우 - SurveyMainPage 참고
const Pagination = ({ totalItems, itemPerPage, currentPage, onPageChange }) => {
  // 전체 페이지 수 계산 (예: 27개 데이터를 10개씩 보여주면 3페이지)
  const totalPages = Math.ceil(totalItems / itemPerPage);

  // 페이지 숫자 배열 생성 (예: [1, 2, 3])
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className={styles.pagination}>
      {/* 이전 페이지 버튼 */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        {"<"}
      </button>

      {/* 페이지 번호 목록 */}
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={currentPage === number ? styles.active : ""}
        >
          {number}
        </button>
      ))}

      {/* 다음 페이지 버튼 */}
      <button
        onClick={() => onPageChange(currentPage + totalPages)}
        disabled={currentPage === totalPages}
      >
        {">"}
      </button>
    </div>
  );
};

export default Pagination;
