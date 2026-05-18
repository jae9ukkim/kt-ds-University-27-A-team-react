import styles from "./Table.module.css";

// 공통 Key-Value 테이블 컴포넌트
// 사용 방법 - SubVariablePanel, TopVariablePanel 참고 바람
const KeyValueTable = ({
  columns = [], // columns: 테이블 구조 정의 (header, key, render, mode)
  data = [], // data: 실제 테이블에 표시할 데이터 목록
  rowKey = "id", // 각 row의 고유 key로 사용할 필드명
}) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <tbody>
          {/* 데이터가 존재할 경우 */}
          {data?.length > 0 ? (
            data.map((item, index) =>
              columns.map((col, idx) => {
                // 병렬 출력: mode === "pair"인 컬럼을 두 개씩 묶어서 한 행에 출력
                if (col.mode === "pair" && idx % 2 === 0) {
                  const nextCol = columns[idx + 1];
                  return (
                    <tr key={`${item[rowKey] || index}-${col.key}`}>
                      <th>{col.header}</th>
                      <td>{col.render ? col.render(item) : item[col.key]}</td>
                      {nextCol && (
                        <>
                          <th>{nextCol.header}</th>
                          <td>
                            {nextCol.render
                              ? nextCol.render(item)
                              : item[nextCol.key]}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                }

                // 세로 출력: mode === "single"인 컬럼은 한 행에 하나씩 출력
                if (col.mode === "single") {
                  return (
                    <tr key={`${item[rowKey] || index}-${col.key}`}>
                      <th>{col.header}</th>
                      {/* 병렬 구조와 맞추기 위해 colSpan=3 적용 */}
                      <td colSpan={3}>
                        {col.render ? col.render(item) : item[col.key]}
                      </td>
                    </tr>
                  );
                }

                return null;
              }),
            )
          ) : (
            // 데이터가 없을 경우 뼈대만 보여줌
            <tr>
              <td colSpan={columns.length}></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default KeyValueTable;
