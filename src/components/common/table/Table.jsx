import styles from "./Table.module.css";

// 공통 테이블 컴포넌트
// columns: 테이블 구조(헤더, 키, 렌더 방식 정의)
// data: 실제 테이블에 표시할 데이터 목록
// 모를 시 - SurveyMainPage 확인
const Table = ({ columns, data }) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        {/* 테이블 헤더 영역 */}
        <thead>
          <tr>
            {/* columns 배열을 기반으로 헤더 생성 */}
            {columns.map((column) => (
              <th key={column.key}>
                {/* 각 컬럼의 header 값 출력 */}
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* 테이블 본문 영역 */}
        <tbody>
          {/* data 배열을 기준으로 row 생성 */}
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={item.id || index}>
                {/* 각 row에서 columns 기준으로 cell 생성 */}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={column.className ? styles[column.className] : ""}
                  >
                    {/* 
                      column.render가 있으면
                      해당 함수로 커스텀 렌더링 실행

                      없으면 item[column.key] 값을 그대로 출력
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
                데이터가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
