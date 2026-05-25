import { datas } from "./data/PageData";
import styles from "./css/List.module.css";
import { Link } from "react-router-dom";
import Button from "../common/button/Button";
import Table from "../common/table/Table";
import Select from "../common/Select/Select";
import Pagination from "../common/pagination/Pagination";
import { useEffect, useRef, useState } from "react";
import InputGroup from "../common/inputGroup/InputGroup.jsx";
import {
  fetchManagerList,
  resetManagerPassword,
  stateChangeManagers,
} from "./fetch/fetch.js";
import SearchInputBox from "./SearchInputBox.jsx";
import Modal, { InfoModal } from "../common/Modal/Modal.jsx";
const getStatusClass = (status) => {
  switch (status) {
    case "Y":
      return "progress"; // 진행중 스타일
    case "N":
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
  const [selectedId, setSelectedId] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [curPage, setCurPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSelectCount, setPageSelectCount] = useState(10);
  const [searchType, setSearchType] = useState("name"); // 기본값: 이름
  const [searchKeyword, setSearchKeyword] = useState("");
  const [modalInputComment, setModalInputComment] = useState("");
  const [resetPasswordData, setResetPasswordData] = useState([]);
  const passwordModalRef = useRef();

  const itemPerPage = pagination?.listSize || pageSelectCount; // 한 페이지에 10개씩 보여줌
  // 현재 페이지 데이터 계산
  const startIndex = (currentPage - 1) * itemPerPage;
  const currentData = managers.slice(startIndex, startIndex + itemPerPage);
  const [passwordResetComment, setPasswordResetComment] = useState("");
  console.log(currentData);

  const dialogRef = useRef();
  const passwordResetModalRef = useRef();
  const submitPasswordReset = async () => {
    if (!passwordResetComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      const result = await resetManagerPassword(
        selectedId,
        passwordResetComment,
      );
      setResetPasswordData(result);

      passwordModalRef.current.showModal();

      setSelectedId([]);
      setIsAllSelected(false);

      setPasswordResetComment("");
    } catch (err) {
      alert("비밀번호 초기화 실패");
    }
  };

  const handleStateChange = async () => {
    if (selectedId.length === 0) {
      alert("비활성화할 계정을 선택하세요.");
      return;
    }
    // 모달 열기
    dialogRef.current.showModal();
  };
  const handlePasswordReset = () => {
    if (selectedId.length === 0) {
      alert("계정을 선택하세요.");
      return;
    }

    passwordResetModalRef.current.showModal();
  };
  const handleCopyPassword = async (id, password) => {
    try {
      await navigator.clipboard.writeText(password);

      alert(`${id} 비밀번호 복사 완료`);
    } catch (err) {
      alert("복사 실패");
    }
  };
  const handleCopyAll = async () => {
    const text = resetPasswordData
      .map((item) => `${item.id} : ${item.resetPassword}`)
      .join("\n");

    await navigator.clipboard.writeText(text);

    alert("전체 복사 완료");
  };
  const modalStateChange = async () => {
    if (selectedId.length === 0) {
      alert("비활성화할 계정을 선택하세요.");
      return;
    }
    if (!modalInputComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      const result = await stateChangeManagers(selectedId, modalInputComment);
      console.log("상태 결과:", result);

      const data = await fetchManagerList(0, 10);
      if (data.error) {
        setError(data.error);
      } else {
        setManagers(data.result.result);
        setPagination(data.pagination);
      }

      setSelectedId([]);
    } catch (err) {
      setError("삭제 중 오류 발생");
    }
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);

    if (isEditMode) {
      setSelectedId([]);
    }
  };
  const handleChange = (e) => {
    setPageSelectCount(Number(e.target.value));
  };

  useEffect(() => {
    setCurPage(1);
  }, [pageSelectCount]);

  const onPageChangeHandler = (pageNo) => {
    setCurPage(pageNo);
  };
  const loadManagers = async () => {
    const data = await fetchManagerList(
      curPage - 1,
      pageSelectCount,
      searchType,
      searchKeyword,
    );

    if (data.error) {
      setError(data.error);
    } else {
      setManagers(data.result.result);
      setPagination(data.pagination);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      await loadManagers();
    };

    fetchData();
  }, [curPage, pageSelectCount]);

  const handleStatusChange = (value) => {
    setSearchType(value);
  };

  const handleKeywordChange = (value) => {
    setSearchKeyword(value);
  };

  const handleSearch = async () => {
    setCurPage(1);

    const data = await fetchManagerList(
      0,
      pageSelectCount,
      searchType,
      searchKeyword,
    );

    if (data.error) {
      setError(data.error);
      return;
    }

    if (data.result.result.length === 0) {
      // 검색 결과 없음 → alert 띄우기
      const confirmed = window.confirm(
        "검색 결과가 없습니다. 전체 리스트를 다시 불러올까요?",
      );
      if (confirmed) {
        const defaultData = await fetchManagerList(0, pageSelectCount, "", "");
        setManagers(defaultData.result.result);
        setPagination(defaultData.pagination);
      }
    } else {
      // 검색 결과 있음 → 정상적으로 반영
      setManagers(data.result.result);
      setPagination(data.pagination);
    }
  };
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
              // 전체 선택은 상태 검사 없이 그냥 가능하게 둠
              setIsAllSelected(true);
              setSelectedId(currentData.map((m) => m.id));
            } else {
              setIsAllSelected(false);
              setSelectedId([]);
            }
          }}
        />
      ),
      key: "checkboxAll",
      render: (item) => (
        <input
          type="checkbox"
          checked={selectedId.includes(item.id)}
          onChange={(e) => {
            if (e.target.checked) {
              // 개별 선택 시 상태 비교
              if (selectedId.length > 0) {
                const firstSelected = managers.find(
                  (m) => m.id === selectedId[0],
                );
                if (firstSelected && firstSelected.state !== item.state) {
                  alert("상태가 같은 계정만 선택할 수 있습니다.");
                  return; // 선택 취소
                }
              }

              const newSelected = [...selectedId, item.id];
              setSelectedId(newSelected);
              if (newSelected.length === currentData.length) {
                setIsAllSelected(true);
              }
            } else {
              const newSelected = selectedId.filter((id) => id !== item.id);
              setSelectedId(newSelected);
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
        <Link
          to={`/managerDetail/${item.id}`}
          className={tableStyles.titleLink}
        >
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
      key: "lgnFailCnt",
    },
    {
      header: "활성화상태",
      key: "state",
      render: (item, tableStyles) => (
        <span
          className={`${tableStyles.status} ${tableStyles[getStatusClass(item.state)]}`}
        >
          {item.state}
        </span>
      ),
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
              <></>
            )}
          </>
        </div>

        <div className={styles.selectBox}>
          <Select
            options={selectOptionData}
            variant="cancel"
            onChange={handleChange}
          />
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
                <button
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  onClick={handlePasswordReset}
                >
                  초기화
                </button>
              </>
            ) : (
              <button
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={toggleEditMode}
              >
                선택옵션
              </button>
            )}
          </div>

          {/* 오른쪽: 검색 */}
          <div className={styles.rightArea}>
            {/* 검색 */}
            <SearchInputBox
              handleSearch={handleSearch}
              status={searchType}
              keyword={searchKeyword}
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
            totalItems={pagination?.pageCount * pagination.pageCountInGroup}
            itemPerPage={pagination.pageCountInGroup}
            currentPage={pagination.pageNo + 1}
            onPageChange={onPageChangeHandler}
          />
        </div>

        <div className={styles.buttonGroup}>
          <Button variant="success" text="Excel" />
          {/* <Button variant="primary" text="초기화" />
          <Button variant="danger" text="삭제" /> */}
        </div>
      </div>
      <Modal
        dialogRef={dialogRef}
        title="계정 비활성화"
        onConfirm={modalStateChange}
        // onConfirm={handleStateChange}
        onClose={() => console.log("닫힘")}
      >
        선택한 계정을 비활성화하시겠습니까?
        <div className={styles.modalDivWrapper}>
          {selectedId.map((id) => (
            <div key={id} className={styles.modalSelectedData}>
              {id}
            </div>
          ))}
        </div>
        <InputGroup
          onChange={(e) => setModalInputComment(e.target.value)}
          label="변경사유"
          type="text"
          placeholder="사유를 입력해주세요"
        />
      </Modal>
      <Modal
        dialogRef={passwordResetModalRef}
        title="비밀번호 초기화"
        onConfirm={submitPasswordReset}
        onClose={() => console.log("닫힘")}
      >
        선택한 계정의 비밀번호를 초기화하시겠습니까?
        <div className={styles.modalDivWrapper}>
          {selectedId.map((id) => (
            <div key={id} className={styles.modalSelectedData}>
              {id}
            </div>
          ))}
        </div>
        <InputGroup
          onChange={(e) => setPasswordResetComment(e.target.value)}
          label="변경사유"
          type="text"
          placeholder="사유를 입력해주세요"
        />
      </Modal>
      <InfoModal
        dialogRef={passwordModalRef}
        title="초기화 비밀번호"
        onConfirm={async () => {
          alert("비밀번호 확인이 완료되었습니다.");

          await loadManagers();
        }}
      >
        <div className={styles.warningText}>
          ⚠ 확인 버튼을 누르면 다시 비밀번호를 확인할 수 없습니다. 반드시 복사
          후 진행해주세요.
        </div>

        <button className={styles.copyButton} onClick={handleCopyAll}>
          전체 복사
        </button>

        <div className={styles.resetPasswordWrapper}>
          {resetPasswordData?.map((item) => (
            <div key={item.id} className={styles.resetPasswordItem}>
              <div className={styles.resetPasswordInfo}>
                <div className={styles.resetId}>{item.id}</div>

                <div className={styles.resetPassword}>{item.resetPassword}</div>
              </div>

              <button
                className={styles.copyButton}
                onClick={() => handleCopyPassword(item.id, item.resetPassword)}
              >
                복사
              </button>
            </div>
          ))}
        </div>
      </InfoModal>
    </>
  );
};
export default AccountList;
