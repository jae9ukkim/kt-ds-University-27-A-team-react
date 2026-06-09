import styles from "../history/LoginHistory.module.css";
import Select from "@common/Select/Select";
import Table from "@common/table/Table";
import Button from "@common/button/Button";
import Modal from "@common/Modal/Modal";
import {
  validateLoginHistorySearchForm,
  validateLoginHistoryExcelForm,
} from "./loginHistoryValidation.js";
import { useEffect, useRef, useState } from "react";
import {
  fetchLoginHistoryList,
  downloadLoginHistoryExcel,
} from "@api/managerFetch.js";
import { useSelector } from "react-redux";
import {
  LOGIN_ROLE_SUPER_OPTIONS,
  LOGIN_ROLE_MEMBER_OPTIONS,
  LOGIN_STATE_OPTIONS,
} from "../../../utils/managerListConstants.js";
import { loginHistoryTableHeaders } from "./loginHistoryColumn.jsx";
import InputGroup from "@common/inputGroup/InputGroup";

const LoginHistory = () => {
  const { userInfo } = useSelector((state) => state.user);
  const today = new Date().toISOString().split("T")[0];
  const [tableData, setTableData] = useState([]);
  const excelModalRef = useRef();
  const [excelInfo, setExcelInfo] = useState({
    downRsn: "",
    fileName: "",
  });
  const defaultRole =
    userInfo?.role === "ROLE_SUPER" ? "ROLE_SUPER" : "ROLE_MEMBER";

  const [search, setSearch] = useState({
    role: defaultRole,
    userId: "",
    userName: "",
    company: "",
    loginDt: today,
    blockYn: "",
  });

  useEffect(() => {
    if (!userInfo?.role) {
      return;
    }

    const nextSearch = {
      ...search,
      role: userInfo.role === "ROLE_SUPER" ? "ROLE_SUPER" : "ROLE_MEMBER",
    };

    setSearch(nextSearch);
    loadLoginHistory(nextSearch);
  }, [userInfo?.role]);

  const roleSelectOptions =
    userInfo?.role === "ROLE_SUPER"
      ? LOGIN_ROLE_SUPER_OPTIONS
      : LOGIN_ROLE_MEMBER_OPTIONS;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSearch((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const loadLoginHistory = async (searchCondition = search) => {
    const result = await fetchLoginHistoryList(searchCondition);

    console.log(result);

    if (result.error) {
      alert(result.error);
      setTableData([]);
      return;
    }

    const resultList = result.result || [];

    const numberedData = resultList.map((item, index) => ({
      ...item,
      id: index + 1,
      company: item.company === "-" ? "시스템관리자" : item.company,
    }));

    setTableData(numberedData);
  };

  const handleSearch = () => {
    const errors = validateLoginHistorySearchForm(search);

    if (errors.length > 0) {
      alert(errors[0]);
      return;
    }

    loadLoginHistory();
  };

  const createExcelFileName = () => {
    const now = new Date();

    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    const second = String(now.getSeconds()).padStart(2, "0");

    return `로그인내역_${hour}${minute}${second}`;
  };

  const handleExcelDownload = () => {
    setExcelInfo({
      downRsn: "",
      fileName: createExcelFileName(),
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
    const errors = validateLoginHistoryExcelForm({
      search,
      excelInfo,
    });

    if (errors.length > 0) {
      alert(errors[0]);
      return;
    }

    await downloadLoginHistoryExcel({
      ...search,
      downRsn: excelInfo.downRsn,
      fileName: excelInfo.fileName,
    });
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.alignCenter}>로그인 내역</h1>

      <div className={styles.searchSection}>
        <div className={styles.searchGrid}>
          <div className={styles.searchRow}>
            <div className={styles.label}>권한</div>
            <div className={styles.field}>
              <Select
                name="role"
                value={search.role}
                onChange={handleChange}
                options={roleSelectOptions}
              />
            </div>

            <div className={styles.label}>아이디</div>
            <div className={styles.field}>
              <input
                type="text"
                name="userId"
                value={search.userId}
                onChange={handleChange}
                className={styles.input}
                placeholder="아이디 입력"
              />
            </div>
          </div>

          <div className={styles.searchRow}>
            <div className={styles.label}>회사명</div>
            <div className={styles.field}>
              <input
                type="text"
                name="company"
                value={search.company}
                onChange={handleChange}
                className={styles.input}
                placeholder="회사명 입력"
              />
            </div>

            <div className={styles.label}>이름</div>
            <div className={styles.field}>
              <input
                type="text"
                name="userName"
                value={search.userName}
                onChange={handleChange}
                className={styles.input}
                placeholder="이름 입력"
              />
            </div>
          </div>

          <div className={styles.searchRow}>
            <div className={styles.label}>로그인 날짜</div>
            <div className={styles.field}>
              <input
                type="date"
                name="loginDt"
                value={search.loginDt}
                onChange={handleChange}
                className={styles.input}
              />
            </div>

            <div className={styles.label}>상태</div>
            <div className={styles.field}>
              <Select
                name="blockYn"
                value={search.blockYn}
                onChange={handleChange}
                options={LOGIN_STATE_OPTIONS}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.searchButton}>
        <Button variant="outline" text="EXCEL" onClick={handleExcelDownload} />

        <Button text="검색" variant="primary" onClick={handleSearch} />
      </div>

      <Table columns={loginHistoryTableHeaders} data={tableData} />
      <Modal
        dialogRef={excelModalRef}
        title="엑셀 다운로드"
        onConfirm={handleExcelConfirm}
        isDisabled={!excelInfo.downRsn.trim() || !excelInfo.fileName.trim()}
      >
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>
            로그인 내역 엑셀 파일을 다운로드합니다.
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
    </div>
  );
};

export default LoginHistory;
