import { datas } from "./data/PageData";
import styles from "./css/List.module.css";
import { Link } from "react-router-dom";
import Button from "../common/button/Button";
import Table from "../common/table/Table";
import Select from "../common/Select/Select";
import Pagination from "../common/pagination/Pagination";
import { useEffect, useState } from "react";
import InputGroup from "../common/inputGroup/InputGroup.jsx";
import { fetchManagerList, stateChangeManagers } from "./fetch/fetch.js";
import SearchBox from "../jys/page/searchBox/SearchBox.jsx";
const getStatusClass = (status) => {
  switch (status) {
    case "활성화":
      return "progress"; // 진행중 스타일
    case "비활성화":
      return "wait"; // 대기 스타일
    case "로그인성공":
      return "complete"; // 완료 스타일
    default:
      return "expired"; // 종료 스타일
  }
};
const selectOptionData = [
  {
    name: "10개씩보기",
    value: "10",
  },
  {
    name: "30개씩보기",
    value: "30",
  },
  {
    name: "50개씩보기",
    value: "50",
  },
  {
    name: "100개씩보기",
    value: "100",
  },
];

const AccountList = ({ name }) => {
  const [managers, setManagers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [error, setError] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [status, setStatus] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);

  const handleStateChange = async () => {
    if (selectedIds.length === 0) {
      alert("비활성화할 계정을 선택하세요.");
      return;
    }

    try {
      const result = await stateChangeManagers(selectedIds);
      console.log("상태 결과:", result);

      // 삭제 성공 후 다시 목록 불러오기
      const data = await fetchManagerList(0, 10);
      if (data.error) {
        setError(data.error);
      } else {
        setManagers(data.result.result);
        setPagination(data.pagination);
      }

      setSelectedIds([]);
    } catch (err) {
      setError("삭제 중 오류 발생");
    }
  };
  // 검색시 페이지 초기화
  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const handleKeywordChange = (value) => {
    setKeyword(value);
    setCurrentPage(1);
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);

    if (isEditMode) {
      setSelectedIds([]);
    }
  };
  useEffect(() => {
    const loadManagers = async () => {
      const data = await fetchManagerList(0, 10);
      if (data.error) {
        setError(data.error);
      } else {
        setManagers(data.result.result);
        setPagination(data.pagination);
      }
    };
    loadManagers();
  }, []);

  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }

  const managertTableHeaders = [
    {
      header: (
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) => {
            if (e.target.checked) {
              setIsAllSelected(true);
              setSelectedIds(currentData.map((m) => m.id)); // 현재 페이지 데이터만 선택
            } else {
              setIsAllSelected(false);
              setSelectedIds([]);
            }
          }}
        />
      ),
      key: "checkboxAll",
      render: (item) => (
        <input
          type="checkbox"
          checked={selectedIds.includes(item.id)}
          onChange={(e) => {
            if (e.target.checked) {
              const newSelected = [...selectedIds, item.id];
              setSelectedIds(newSelected);
              if (newSelected.length === currentData.length) {
                setIsAllSelected(true);
              }
            } else {
              const newSelected = selectedIds.filter((id) => id !== item.id);
              setSelectedIds(newSelected);
              setIsAllSelected(false);
            }
          }}
        />
      ),
    },
    {
      header: "번호",
      key: "count",
    },
    {
      header: "아이디",
      key: "id",
    },
    {
      header: "이메일",
      key: "managerEmail",
    },
    {
      header: "이름",
      key: "name",

      render: (item, tableStyles) => (
        <Link to={`/${item.url}`} className={tableStyles.titleLink}>
          {item.name}
        </Link>
      ),
    },

    {
      header: "등록일",
      key: "crtDt",
    },
    {
      header: "잠김상태",
      key: "blockYn",
    },
    {
      header: "비밀번호 실패횟수",
      key: "loginFailCnt",
    },
    {
      header: "활성화상태",
      key: "state",
    },
    {
      header: "활성화 코멘트",
      key: "stateComment",
      render: (item, tableStyles) => (
        <span
          className={`${tableStyles.status} ${tableStyles[getStatusClass(item.stateComment)]}`}
        >
          {item.stateComment}
        </span>
      ),
    },
  ];
  const userTableHeaders = [
    {
      header: "번호",
      key: "id",
    },
    {
      header: "아이디",
      key: "loginId",
    },
    {
      header: "회사명",
      key: "company",
    },
    {
      header: "이름",
      key: "name",

      render: (item, tableStyles) => (
        <Link to={`/${item.url}`} className={tableStyles.titleLink}>
          {item.name}
        </Link>
      ),
    },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = pagination?.listSize || 10; // 한 페이지에 10개씩 보여줌

  // 현재 페이지 데이터 계산
  const startIndex = (currentPage - 1) * itemPerPage;
  const currentData = managers.slice(startIndex, startIndex + itemPerPage);
  console.log(currentData);

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>{data.title}</h1>
        <div className={styles.bframe}>
          <>
            {name === "userList" ? (
              <>
                <div className={styles.frameItem}>
                  <div className={styles.frameItemRow}>
                    <div className={styles.frameItem}>
                      <div className={styles.label}>{data.companyId}</div>
                      <InputGroup placeholder={data.companyId} />
                    </div>
                    <div className={styles.frameItem}>
                      <div className={styles.label}>{data.crtDt}</div>
                      <InputGroup type="date" placeholder={data.managerEmail} />
                    </div>
                  </div>
                  <div className={styles.frameItemRow}>
                    <div className={styles.frameItem}>
                      <div className={styles.label}>{data.companyName}</div>
                      <InputGroup placeholder={data.companyName} />
                    </div>

                    <div className={styles.frameItemWidth100}>
                      <InputGroup type="date" placeholder={data.managerEmail} />
                    </div>
                  </div>
                  <div className={styles.frameItemRow}>
                    <div className={styles.frameItem}>
                      <div className={styles.label}>{data.userName}</div>
                      <InputGroup placeholder={data.userName} />
                    </div>
                    <div className={styles.frameItem}>
                      <div className={styles.label}>{data.userEmail}</div>
                      <InputGroup placeholder={data.userEmail} />
                    </div>
                  </div>
                </div>
                <div className={styles.frameItemRowButton}>
                  <Button text="검색" variant="primary" />
                </div>
              </>
            ) : (
              <>
                <div className={styles.frameItemRow}>
                  <div className={styles.frameItem}>
                    <div className={styles.label}>{data.managerName}</div>
                    <InputGroup placeholder={data.managerName} />
                  </div>
                  <div className={styles.frameItem}>
                    <div className={styles.label}>{data.managerEmail}</div>
                    <InputGroup placeholder={data.managerEmail} />
                  </div>
                  <div className={styles.frameItemRowButton}>
                    <Button text="검색" variant="primary" />
                  </div>
                </div>
              </>
            )}
          </>
        </div>

        <div className={styles.selectBox}>
          <Select options={selectOptionData} variant="cancel" />
        </div>
        {/* <Table columns={managertTableHeaders} data={currentData} /> */}
        <div className={styles.searchBoxs}>
          {/* 왼쪽: 삭제 버튼 */}
          <div className={styles.leftArea}>
            {isEditMode ? (
              <>
                <button
                  className={`${styles.btn} ${styles.btnSecondary}`}
                  onClick={toggleEditMode}
                >
                  취소
                </button>

                <button
                  className={`${styles.btn} ${styles.btnDanger}`}
                  onClick={handleStateChange}
                >
                  활성화/비활성화
                </button>
              </>
            ) : (
              <button
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={toggleEditMode}
              >
                비활성화
              </button>
            )}
          </div>

          {/* 오른쪽: 검색 */}
          <div className={styles.rightArea}>
            {/* 검색 */}
            <SearchBox
              status={status}
              keyword={keyword}
              onStatusChange={handleStatusChange}
              onKeywordChange={handleKeywordChange}
            />
          </div>
        </div>
        <Table
          columns={managertTableHeaders}
          data={currentData.map((item, index) => ({
            ...item,
            count: index + 1, // 번호를 1부터 시작
          }))}
        />
        <div className={styles.pagination}>
          <Pagination
            totalItems={pagination?.pageCount * itemPerPage || managers.length}
            itemPerPage={itemPerPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>

        <div className={styles.buttonGroup}>
          <Button variant="success" text="Excel" />
          <Button variant="primary" text="초기화" />
          <Button variant="danger" text="삭제" />
        </div>
      </div>
    </>
  );
};
export default AccountList;
