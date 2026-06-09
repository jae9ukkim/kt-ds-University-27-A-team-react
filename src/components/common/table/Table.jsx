import styles from "./Table.module.css";

// 공통 테이블 컴포넌트
// 사용 방법 - SurveyPage 참고 바람
const Table = ({
  columns = [],
  data = [],
  rowKey = "id",
  emptyText = "데이터가 없습니다.",
  onRowClick,
  scrollable = false,
  maxHeight = 250,
}) => {
  return (
    <div
      className={`${styles.tableWrapper} ${
        scrollable ? styles.scrollable : ""
      }`}
      style={scrollable ? { maxHeight: `${maxHeight}px` } : undefined}
    >
      <table className={styles.table}>
        {/* 테이블 헤더 영역 */}
        <thead>
          <tr>
            {/* columns 배열을 기반으로 헤더 생성 */}
            {columns.map((column, index) => (
              <th
                key={column.key || index} // key값이 없을 경우 index 사용
                style={{
                  width: column.width || "auto",
                }}
                // th 전용 클래스 + 정렬 클래스 적용
                className={`
                  ${column.thClassName || ""}
                  ${column.align ? styles[column.align] : ""}
                `}
              >
                {/* 각 컬럼의 header 값 출력 */}
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* 테이블 본문 영역 */}
        <tbody>
          {/* data 배열을 기준으로 row 생성 */}
          {/* '?' => API 호출 전 undefined 방지 */}
          {data?.length > 0 ? (
            data.map((item, index) => (
              <tr
                key={item[rowKey] || index}
                onClick={() => onRowClick && onRowClick(item)}
              >
                {/* 
                  rowKey 기준으로 고유 key 설정 
                  ex) item.id 
                  ex) item.boardId
                  */}
                {/* 각 row에서 columns 기준으로 cell 생성 */}
                {columns.map((column, colIndex) => (
                  <td
                    key={column.key || colIndex}
                    // td 전용 클래스 + 정렬 클래스 적용
                    className={`
                      ${column.tdClassName || ""}
                      ${column.align ? styles[column.align] : ""}
                    `}
                  >
                    {/*
                      column.render 존재 시

                      커스텀 렌더링 실행

                      예:
                      - Link
                      - 버튼
                      - 상태 뱃지
                      - 날짜 포맷
                      - JSX UI 등

                      render가 없으면
                      item[column.key] 값 그대로 출력
                    */}
                    {column.render
                      ? column.render(item, styles)
                      : item[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              {/* 해당 데이터가 없을 경우 */}
              <td colSpan={columns.length} className={styles.empty}>
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
