import styles from "./MergeTable.module.css";

// 병합 테이블 컴포넌트
// rowSpan / colSpan 지원
// 일반 Table과 다르게 cell 단위 객체 기반으로 동작
const MergeTable = ({
  columns = [], // 테이블 컬럼 구조 정의 배열
  data = [], // 테이블에 출력할 데이터 배열

  headerRows = [], // 다중 헤더 구조 rowSpan / colSpan 지원

  // 각 row의 고유 key로 사용할 필드명
  // 기본값은 "id"
  // 데이터 구조에 따라 boardId, userId 등으로 변경 가능
  rowKey = "id",
  emptyText = "데이터가 없습니다.",
}) => {
  // 병합된 셀 여부 저장 객체
  // 이미 병합 처리된 셀은 렌더링 생략하기 위해 사용
  const skipMap = {};

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          {/*
    headerRows가 존재하면 병합 가능한 다중 헤더 구조 사용

    ex)
    [
      [
        { content: "회원정보", colSpan: 2 },
        { content: "상태", rowSpan: 2 },
      ],

      [
        { content: "이름" },
        { content: "이메일" },
      ],
    ]
  */}
          {headerRows.length > 0 ? (
            /*
      headerRows 배열 기준으로
      tr 생성

      row = 헤더 한 줄
    */
            headerRows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {/*
          현재 row 내부 cell 기준으로
          th 생성
        */}
                {row.map((cell, cellIndex) => (
                  <th
                    // 고유 key 설정
                    key={cellIndex}
                    // 세로 병합 지정 안 하면 기본 1
                    rowSpan={cell.rowSpan || 1}
                    // 가로 병합 수 지정 안 하면 기본 1
                    colSpan={cell.colSpan || 1}
                    /*
              정렬 클래스 적용

              ex)
              align: "center"
            */
                    className={cell.align ? styles[cell.align] : ""}
                    /*
              width 지정 가능

              ex)
              width: "120px"
            */
                    style={{
                      width: cell.width || "auto",
                    }}
                  >
                    {/* 헤더 내용 출력 */}
                    {cell.content}
                  </th>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              {columns.map((column, index) => (
                <th
                  // key가 없으면 index 사용
                  key={column.key || index}
                  /*
            컬럼 정렬 클래스 적용

            ex)
            align: "right"
          */
                  className={column.align ? styles[column.align] : ""}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          )}
        </thead>

        {/* 테이블 본문 영역 */}
        <tbody>
          {/*
            data?.length 사용 이유

            API 호출 전 data가 undefined일 경우
            에러 발생 방지
          */}
          {data?.length > 0 ? (
            // data 배열 기준으로 row 생성
            data.map((item, rowIndex) => (
              <tr
                // rowKey 기준으로 고유 key 설정
                // ex) item.id
                // ex) item.boardId
                key={item[rowKey] || rowIndex}
              >
                {/* columns 기준으로 td 생성 */}
                {columns.map((column, colIndex) => {
                  // 현재 cell 위치 key
                  // ex) "0-1"
                  const cellKey = `${rowIndex}-${colIndex}`;

                  /*
                    이미 병합 처리된 셀이라면
                    렌더링 생략

                    ex)
                    rowSpan=2인 경우
                    아래 row cell은 출력 안 함
                  */
                  if (skipMap[cellKey]) {
                    return null;
                  }

                  /*
                    기본 cell 데이터 구조

                    content   : 실제 출력 내용
                    rowSpan   : 세로 병합
                    colSpan   : 가로 병합
                    className : 추가 스타일 클래스
                  */
                  let cellData = {
                    content: item[column.key],
                    rowSpan: 1,
                    colSpan: 1,
                    className: "",
                  };

                  /*
                    render 함수 존재 시

                    cell 데이터를 커스텀 처리

                    단순 JSX 반환 가능
                    또는 객체 형태 반환 가능
                  */
                  if (column.render) {
                    const renderResult = column.render(item, rowIndex);

                    /*
                      JSX만 반환한 경우

                      ex)
                      render: () => <span>완료</span>
                    */
                    if (
                      typeof renderResult !== "object" ||
                      renderResult?.$$typeof
                    ) {
                      cellData.content = renderResult;
                    } else {
                      /*
                      객체 반환한 경우

                      ex)
                      render: () => ({
                        content: "개발팀",
                        rowSpan: 2,
                      })
                    */
                      cellData = {
                        ...cellData,
                        ...renderResult,
                      };
                    }
                  }

                  /*
                    rowSpan 병합 처리

                    병합 대상 아래 셀들을
                    skipMap에 저장해서 렌더링 생략
                  */
                  if (cellData.rowSpan > 1) {
                    for (let i = 1; i < cellData.rowSpan; i++) {
                      skipMap[`${rowIndex + i}-${colIndex}`] = true;
                    }
                  }

                  /*
                    colSpan 병합 처리

                    병합 대상 오른쪽 셀들을
                    skipMap에 저장해서 렌더링 생략
                  */
                  if (cellData.colSpan > 1) {
                    for (let i = 1; i < cellData.colSpan; i++) {
                      skipMap[`${rowIndex}-${colIndex + i}`] = true;
                    }
                  }

                  return (
                    <td
                      key={column.key || colIndex}
                      // 병합 속성 적용
                      rowSpan={cellData.rowSpan}
                      colSpan={cellData.colSpan}
                      // 추가 클래스 + 정렬 클래스 적용
                      className={`
                        ${cellData.className || ""}
                        ${column.className || ""}
                        ${column.align ? styles[column.align] : ""}
                      `}
                    >
                      {/* 셀 내용 출력 */}
                      {cellData.content}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            // 데이터가 없을 경우 출력
            <tr>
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

export default MergeTable;

{
  /*
데이터 넣어서 작성하는 방법
const data = [
  {
    id: 1,
    department: "개발팀",
    name: "홍길동",
    status: "근무중",
  },

  {
    id: 2,
    department: "개발팀",
    name: "김철수",
    status: "휴가",
  },
];

const columns = [
  {
    header: "부서",
    key: "department",
    align: "center",

    render: (item, rowIndex) => {
      // 첫 번째 row만 출력
      if (rowIndex === 0) {
        return {
          content: item.department,
          rowSpan: 2,
        };
      }

      return {
        content: item.department,
      };
    },
  },

  {
    header: "이름",
    key: "name",
  },

  {
    header: "상태",
    key: "status",
  },
];

header 데이터 넣을 시 이 형식으로 작성
const headerRows = [
  [
    {
      content: "회원정보",
      colSpan: 2,
      align: "center",
    },

    {
      content: "상태",
      rowSpan: 2,
      align: "center",
    },
  ],

  [
    {
      content: "이름",
      align: "center",
    },

    {
      content: "이메일",
      align: "center",
    },
  ],
];
  
*/
}
