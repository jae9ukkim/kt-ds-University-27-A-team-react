import styles from "../listAll/ListMember.module.css";
import Button from "@common/button/Button.jsx";
import Table from "@common/table/Table.jsx";
import Select from "@common/Select/Select.jsx";
import Pagination from "@common/pagination/Pagination.jsx";
import { useEffect, useRef, useState } from "react";
import InputGroup from "@common/inputGroup/InputGroup.jsx";
import {
  fetchMemberList,
  resetMemberPassword,
  selectDeleteMember,
  downloadMemberExcel,
} from "@api/managerFetch.js";
import Modal, { InfoModal } from "@common/Modal/Modal.jsx";
import {
  MEMBER_SELECT_OPTION_DATA,
  MEMBER_SELECT_OPTION_DATA2,
} from "../../../utils/managerListConstants.js";
import { getMemberTableHeaders } from "./MemberListColumn.jsx";

const AccountMemberList = () => {
  const [members, setMembers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [error, setError] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [pageSelectCount, setPageSelectCount] = useState(10);
  const [curPage, setCurPage] = useState(1);

  const [modalInputComment, setModalInputComment] = useState("");
  const [passwordResetComment, setPasswordResetComment] = useState("");
  const [resetPasswordData, setResetPasswordData] = useState([]);
  const [excelInfo, setExcelInfo] = useState({
    downRsn: "",
    fileName: "",
  });
  const createMemberExcelFileName = () => {
    const now = new Date();

    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    const second = String(now.getSeconds()).padStart(2, "0");

    return `회원목록_${hour}${minute}${second}`;
  };

  const itemPerPage = pagination?.listSize || pageSelectCount;
  const currentData = members;

  console.log(currentData);

  const dialogRef = useRef();
  const passwordResetModalRef = useRef();
  const passwordModalRef = useRef();
  const excelModalRef = useRef();

  const [search, setSearch] = useState({
    id: "",
    company: "",
    name: "",
    email: "",
    startDt: "",
    endDt: "",
    blockYn: "",
  });

  const handleChange2 = (e) => {
    const { name, value } = e.target;

    setSearch((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const loadMembers = async (page = curPage) => {
    const data = await fetchMemberList(page - 1, pageSelectCount, search);

    if (data.error) {
      setError(data.error);
    } else {
      setMembers(data.result.result);
      setPagination(data.pagination);
    }
  };

  useEffect(() => {
    loadMembers();
  }, [curPage, pageSelectCount, search.blockYn]);

  const onPageChangeHandler = (pageNo) => {
    setCurPage(pageNo);
    setSelectedId([]);
    setIsAllSelected(false);
  };

  const handleChange = (e) => {
    setPageSelectCount(Number(e.target.value));
    setCurPage(1);
    setSelectedId([]);
    setIsAllSelected(false);
  };

  const toggleEditMode = () => {
    setIsEditMode((prev) => !prev);

    if (isEditMode) {
      setSelectedId([]);
      setIsAllSelected(false);
    }
  };

  const handleSearch = async () => {
    setCurPage(1);

    const data = await fetchMemberList(0, pageSelectCount, search);

    if (data.error) {
      setError(data.error);
      return;
    }

    if (data.result.result.length === 0) {
      const confirmed = window.confirm(
        "검색 결과가 없습니다. 전체 리스트를 다시 불러올까요?",
      );

      if (confirmed) {
        const defaultData = await fetchMemberList(0, pageSelectCount, {});

        setMembers(defaultData.result.result);
        setPagination(defaultData.pagination);
      }
    } else {
      setMembers(data.result.result);
      setPagination(data.pagination);
    }
  };
  const handleExcelDownload = () => {
    setExcelInfo({
      downRsn: "",
      fileName: createMemberExcelFileName(),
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
    await downloadMemberExcel({
      pageNo: curPage - 1,
      listSize: pageSelectCount,
      search,
      downRsn: excelInfo.downRsn,
      fileName: excelInfo.fileName,
    });
  };

  const handleStateChange = () => {
    if (selectedId.length === 0) {
      alert("계정을 선택하세요.");
      return;
    }

    dialogRef.current.showModal();
  };

  const modalStateChange = async () => {
    if (!modalInputComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      await selectDeleteMember(selectedId, modalInputComment);

      await loadMembers();

      setSelectedId([]);
      setIsAllSelected(false);
      setModalInputComment("");
    } catch (err) {
      setError("삭제처리 중 오류 발생");
    }
  };

  const handlePasswordReset = () => {
    if (selectedId.length === 0) {
      alert("계정을 선택하세요.");
      return;
    }

    passwordResetModalRef.current.showModal();
  };

  const submitPasswordReset = async () => {
    if (!passwordResetComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      const result = await resetMemberPassword(
        selectedId,
        passwordResetComment,
      );

      const resultList = Array.isArray(result) ? result : result.result || [];

      setResetPasswordData(resultList);
      console.log("비밀번호 초기화 결과:", result);
      setResetPasswordData(result);

      passwordResetModalRef.current.close();
      passwordModalRef.current.showModal();

      setSelectedId([]);
      setIsAllSelected(false);
      setPasswordResetComment("");
    } catch (err) {
      alert("비밀번호 초기화 실패");
    }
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

  const getMemberIdByUuid = (uuid) => {
    const member = members.find((m) => m.uuid === uuid);
    return member ? member.id : uuid;
  };

  const userTableHeaders = getMemberTableHeaders({
    isAllSelected,
    setIsAllSelected,
    selectedId,
    setSelectedId,
    currentData,
  });

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.pageTitle}>사용자 계정 관리</h1>

        <div className={styles.searchSection}>
          <div className={styles.searchPanel}>
            <div className={styles.searchRow}>
              <div className={styles.searchTitle}>아이디</div>
              <div className={styles.searchField}>
                <input
                  className={styles.searchInput}
                  name="id"
                  value={search.id}
                  onChange={handleChange2}
                />
              </div>
            </div>

            <div className={styles.searchRow}>
              <div className={styles.searchTitle}>이름</div>
              <div className={styles.searchField}>
                <input
                  className={styles.searchInput}
                  name="name"
                  value={search.name}
                  onChange={handleChange2}
                />
              </div>
            </div>

            <div className={styles.searchRow}>
              <div className={styles.searchTitle}>회사명</div>
              <div className={styles.searchField}>
                <input
                  className={styles.searchInput}
                  name="company"
                  value={search.company}
                  onChange={handleChange2}
                />
              </div>
            </div>

            <div className={styles.searchRow}>
              <div className={styles.searchTitle}>이메일</div>
              <div className={styles.searchField}>
                <input
                  className={styles.searchInput}
                  name="email"
                  value={search.email}
                  onChange={handleChange2}
                />
              </div>
            </div>

            <div className={styles.searchRow}>
              <div className={styles.searchTitle}>등록일</div>

              <div className={styles.dateArea}>
                <input
                  type="date"
                  className={styles.searchInput}
                  name="startDt"
                  value={search.startDt}
                  onChange={handleChange2}
                />

                <span>~</span>

                <input
                  type="date"
                  className={styles.searchInput}
                  name="endDt"
                  value={search.endDt}
                  onChange={handleChange2}
                />

                <div className={styles.searchButtonArea}>
                  <Button
                    text="검색"
                    variant="primary"
                    onClick={handleSearch}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.tableToolbar}>
          <div className={styles.filterArea}>
            {isEditMode ? (
              <>
                <Button text="취소" variant="cancel" onClick={toggleEditMode} />

                <Button
                  text="비밀번호 초기화"
                  variant="primary"
                  onClick={handlePasswordReset}
                />

                <Button
                  text="삭제"
                  variant="danger"
                  onClick={handleStateChange}
                />
              </>
            ) : (
              <>
                <Button
                  text="선택관리"
                  variant="success"
                  onClick={toggleEditMode}
                />
                <Button
                  text="Excel"
                  variant="outline"
                  onClick={handleExcelDownload}
                />
              </>
            )}
          </div>
          <div className={styles.actionArea}>
            <div>
              <Select
                options={MEMBER_SELECT_OPTION_DATA}
                variant="cancel"
                onChange={handleChange}
              />
            </div>
            <div>
              <Select
                options={MEMBER_SELECT_OPTION_DATA2}
                variant="cancel"
                onChange={(e) => {
                  setSearch((prev) => ({
                    ...prev,
                    blockYn: e.target.value,
                  }));
                }}
              />
            </div>
          </div>
        </div>

        <Table
          columns={userTableHeaders}
          data={currentData.map((item, index) => ({
            ...item,
            displayId: item.id,
            id: item.uuid || `${item.id}-${curPage}-${index}`,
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
        title="회원 삭제"
        onConfirm={modalStateChange}
      >
        선택한 계정을 삭제처리 하시겠습니까?
        <div className={styles.modalDivWrapper}>
          {selectedId.map((uuid) => (
            <div key={uuid} className={styles.modalSelectedData}>
              {getMemberIdByUuid(uuid)}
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
      >
        선택한 계정의 비밀번호를 초기화하시겠습니까?
        <div className={styles.modalDivWrapper}>
          {selectedId.map((uuid) => (
            <div key={uuid} className={styles.modalSelectedData}>
              {getMemberIdByUuid(uuid)}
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
          alert("확인 완료");
          await loadMembers();
        }}
      >
        <div className={styles.warningText}>⚠ 반드시 복사 후 진행해주세요.</div>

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
            회원 목록 엑셀 파일을 다운로드합니다.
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

export default AccountMemberList;
