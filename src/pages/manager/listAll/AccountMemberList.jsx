import styles from "../listAll/ListMember.module.css";
import { Link } from "react-router-dom";
import Button from "../../../components/common/button/Button.jsx";
import Table from "../../../components/common/table/Table.jsx";
import Select from "../../../components/common/Select/Select.jsx";
import Pagination from "../../../components/common/pagination/Pagination.jsx";
import { useEffect, useRef, useState } from "react";
import InputGroup from "../../../components/common/inputGroup/InputGroup.jsx";
import {
  fetchMemberList,
  resetMemberPassword,
  selectDeleteMember,
  downloadMemberExcel,
} from "../fetch/fetch.js";
import Modal, { InfoModal } from "../../../components/common/Modal/Modal.jsx";

const getStatusClass = (status) => {
  switch (status) {
    case "Y":
      return "progress";
    case "N":
      return "wait";
    default:
      return "expired";
  }
};

const selectOptionData = [
  { name: "10개씩보기", value: "10" },
  { name: "30개씩보기", value: "30" },
  { name: "50개씩보기", value: "50" },
  { name: "100개씩보기", value: "100" },
];
const selectOptionData2 = [
  {
    name: "계정상태 전체보기",
    value: "",
  },
  {
    name: "사용중인 계정만 보기",
    value: "N",
  },
  {
    name: "잠긴계정만 보기",
    value: "Y",
  },
];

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

  const itemPerPage = pagination?.listSize || pageSelectCount;
  const currentData = members;
  console.log(currentData);
  const dialogRef = useRef();
  const passwordResetModalRef = useRef();
  const passwordModalRef = useRef();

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
  const handleExcelDownload = async () => {
    await downloadMemberExcel({
      pageNo: curPage - 1,
      listSize: pageSelectCount,
      search,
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
  // const data = datas[name];

  // if (!data) {
  //   return <h1>데이터 없음</h1>;
  // }

  const userTableHeaders = [
    {
      header: (
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) => {
            if (e.target.checked) {
              setIsAllSelected(true);
              setSelectedId(currentData.map((m) => m.uuid));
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
          checked={selectedId.includes(item.uuid)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedId((prev) =>
                prev.includes(item.uuid) ? prev : [...prev, item.uuid],
              );
            } else {
              setSelectedId((prev) =>
                prev.filter((uuid) => uuid !== item.uuid),
              );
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
      key: "displayId",
    },
    {
      header: "회사명",
      key: "company",
    },
    {
      header: "생성일",
      key: "regDt",
    },
    {
      header: "이메일인증 유/무",
      key: "emailAccYn",
      render: (item, tableStyles) => (
        <span
          className={`${tableStyles.emailAccYn} ${
            tableStyles[getStatusClass(item.emailAccYn)]
          }`}
        >
          {item.emailAccYn}
        </span>
      ),
    },
    {
      header: "이름",
      key: "name",
      render: (item, tableStyles) => (
        <Link to={`/memberDetail/${item.id}`} className={tableStyles.titleLink}>
          {item.name}
        </Link>
      ),
    },
    {
      header: "계정잠금상태",
      key: "blockYn",
      render: (item, tableStyles) => (
        <span
          className={`${tableStyles.status} ${
            tableStyles[getStatusClass(item.blockYn)]
          }`}
        >
          {item.blockYn}
        </span>
      ),
    },
  ];

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>사용자계정 목록</h1>
        <div className={styles.frameItem}>
          <div className={styles.frameItemRow}>
            <div className={styles.frameItem}>
              <div className={styles.label}>아이디</div>
              <InputGroup
                name="id"
                value={search.id}
                onChange={handleChange2}
                placeholder="아이디입력"
              />
            </div>
            <div className={styles.frameItem}>
              <div className={styles.label}>회사명</div>
              <InputGroup
                name="company"
                value={search.company}
                onChange={handleChange2}
                placeholder="회사명입력"
              />
            </div>
          </div>
          <div className={styles.frameItemRow}>
            <div className={styles.frameItem}>
              <div className={styles.label}>이름</div>
              <InputGroup
                name="name"
                value={search.name}
                onChange={handleChange2}
                placeholder="이름입력"
              />
            </div>
            <div className={styles.frameItem}>
              <div className={styles.label}>이메일</div>
              <InputGroup
                name="email"
                value={search.email}
                onChange={handleChange2}
                placeholder="이메일입력"
              />
            </div>
          </div>
          <div className={styles.frameItemRow}>
            <div className={styles.frameItem}>
              <div className={styles.label}>시작일</div>
              <InputGroup
                type="date"
                name="startDt"
                value={search.startDt}
                onChange={handleChange2}
              />
            </div>
            <div className={styles.frameItem}>
              <div className={styles.label}>종료일</div>
              <InputGroup
                type="date"
                name="endDt"
                value={search.endDt}
                onChange={handleChange2}
              />
            </div>
          </div>
        </div>
        <div className={styles.frameItemRowButton}>
          <Button text="검색" variant="primary" onClick={handleSearch} />
        </div>
        <div className={styles.selectBox}>
          <Select
            options={selectOptionData}
            variant="cancel"
            onChange={handleChange}
          />
          <Select
            options={selectOptionData2}
            variant="cancel"
            onChange={(e) => {
              setSearch((prev) => ({
                ...prev,
                blockYn: e.target.value,
              }));
              setCurPage(1);
              setSelectedId([]);
              setIsAllSelected(false);
            }}
          />

          <div className={styles.searchBoxs}>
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
                    className={`${styles.btn} ${styles.btnPrimary}`}
                    onClick={handlePasswordReset}
                  >
                    비밀번호 초기화
                  </button>

                  <button
                    className={`${styles.btn} ${styles.btnDanger}`}
                    onClick={handleStateChange}
                  >
                    삭제
                  </button>
                </>
              ) : (
                <button
                  className={`${styles.btn} ${styles.btnSuccess}`}
                  onClick={toggleEditMode}
                >
                  선택옵션
                </button>
              )}
            </div>
          </div>
        </div>
        <Table
          columns={userTableHeaders}
          data={currentData.map((item, index) => ({
            ...item,

            displayId: item.id,
            //id : - 로 초기화해서 페이징 NO가 깨진다..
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

        <div className={styles.buttonGroup}>
          <Button
            variant="success"
            text="Excel"
            onClick={handleExcelDownload}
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
    </>
  );
};

export default AccountMemberList;
