import styles from "../listAll/List.module.css";
import Button from "@common/button/Button.jsx";
import Table from "@common/table/Table.jsx";
import Select from "@common/Select/Select.jsx";
import Pagination from "@common/pagination/Pagination.jsx";
import { useEffect, useRef, useState } from "react";
import InputGroup from "@common/inputGroup/InputGroup.jsx";
import {
  fetchManagerList,
  resetManagerPassword,
  stateChangeManagers,
  downloadManagerExcel,
} from "@api/managerFetch.js";
import SearchInputBox from "./SearchInputBox.jsx";
import Modal, { InfoModal } from "@common/Modal/Modal.jsx";
import {
  SELECT_OPTION_DATA,
  SELECT_OPTION_DATA2,
} from "../../../utils/managerListConstants.js";
import { getManagerTableHeaders } from "./ManagerListColumn.jsx";

const AccountList = () => {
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
  const [state, setState] = useState("");
  const [excelInfo, setExcelInfo] = useState({
    downRsn: "",
    fileName: "",
  });
  const passwordModalRef = useRef();
  const excelModalRef = useRef();

  const itemPerPage = pagination?.listSize || pageSelectCount; // 한 페이지에 10개씩 보여줌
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

      await loadManagers();

      setSelectedId([]);
      setIsAllSelected(false);
      setModalInputComment("");
      dialogRef.current.close();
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
      state,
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
  }, [curPage, pageSelectCount, state]);
  const createManagerExcelFileName = () => {
    const now = new Date();

    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    const second = String(now.getSeconds()).padStart(2, "0");

    return `관리자목록_${hour}${minute}${second}`;
  };
  const handleExcelDownload = () => {
    setExcelInfo({
      downRsn: "",
      fileName: createManagerExcelFileName(),
    });

    excelModalRef.current.showModal();
  };
  const handleExcelInfoChange = (e) => {
    const { name, value } = e.target;

    setExcelInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleExcelConfirm = async () => {
    await downloadManagerExcel({
      pageNo: curPage - 1,
      listSize: pageSelectCount,
      searchType,
      searchKeyword,
      state,
      downRsn: excelInfo.downRsn,
      fileName: excelInfo.fileName,
    });
  };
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
      state,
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
        const defaultData = await fetchManagerList(
          0,
          pageSelectCount,
          "",
          "",
          "",
        );

        setManagers(defaultData.result.result);
        setPagination(defaultData.pagination);
      }
    } else {
      // 검색 결과 있음 → 정상적으로 반영
      setManagers(data.result.result);
      setPagination(data.pagination);
    }
  };

  // const data = datas[name];
  // if (!data) {
  //   return <h1>데이터 없음</h1>;
  // }

  const managertTableHeaders = getManagerTableHeaders({
    isAllSelected,
    setIsAllSelected,
    selectedId,
    setSelectedId,
    currentData,
    managers,
  });

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>관리자 계정 관리</h1>
        <div className={styles.leftArea}>
          <div className={styles.actionArea}>
            {isEditMode ? (
              <>
                <button
                  className={`${styles.btn} ${styles.btnSecondary}`}
                  onClick={toggleEditMode}
                >
                  취소
                </button>

                <button
                  className={`${styles.btn} ${styles.btnSuccess}`}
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
              <>
                <button
                  className={`${styles.btn} ${styles.btnSuccess}`}
                  onClick={toggleEditMode}
                >
                  선택옵션
                </button>

                <Button
                  variant="outline"
                  text="Excel"
                  onClick={handleExcelDownload}
                />
              </>
            )}
          </div>

          <div className={styles.searchBoxs}>
            <div className={styles.selectBox}>
              <Select
                options={SELECT_OPTION_DATA}
                variant="cancel"
                onChange={handleChange}
              />
            </div>

            <div className={styles.selectBox}>
              <Select
                options={SELECT_OPTION_DATA2}
                variant="cancel"
                onChange={(e) => {
                  setState(e.target.value);
                  setCurPage(1);
                }}
              />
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
        </div>

        <Table
          columns={managertTableHeaders}
          data={currentData.map((item, index) => ({
            ...item,
            count: (curPage - 1) * itemPerPage + index + 1,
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
          value={modalInputComment}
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
          value={passwordResetComment}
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
      <Modal
        dialogRef={excelModalRef}
        title="엑셀 다운로드"
        onConfirm={handleExcelConfirm}
        isDisabled={!excelInfo.downRsn.trim() || !excelInfo.fileName.trim()}
      >
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>
            관리자 목록 엑셀 파일을 다운로드합니다.
          </div>
        </div>

        <InputGroup
          label="다운로드 사유"
          type="text"
          name="downRsn"
          value={excelInfo.downRsn}
          onChange={handleExcelInfoChange}
          placeholder="사유를 입력해주세요"
        />

        <InputGroup
          label="파일명"
          type="text"
          name="fileName"
          value={excelInfo.fileName}
          onChange={handleExcelInfoChange}
          placeholder="파일명을 입력해주세요"
          disabled
        />
      </Modal>
    </>
  );
};

export default AccountList;
