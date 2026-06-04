import styles from "../history/LoginHistory.module.css";
import Select from "@common/Select/Select";
import Table from "@common/table/Table";
import Button from "@common/button/Button";
import InputGroup from "@common/inputGroup/InputGroup";
import { useEffect, useState } from "react";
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

const LoginHistory = () => {
  const { userInfo } = useSelector((state) => state.user);
  const today = new Date().toISOString().split("T")[0];
  const [tableData, setTableData] = useState([]);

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

    setSearch((prev) => ({
      ...prev,
      role: userInfo.role === "ROLE_SUPER" ? "ROLE_SUPER" : "ROLE_MEMBER",
    }));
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

  const loadLoginHistory = async () => {
    const result = await fetchLoginHistoryList(search);

    console.log(result);

    const numberedData = result.result.map((item, index) => ({
      ...item,
      id: index + 1,
    }));

    setTableData(result.result);
    setTableData(numberedData);
  };

  useEffect(() => {
    loadLoginHistory();
  }, []);

  const handleSearch = () => {
    loadLoginHistory();
  };

  const handleExcelDownload = async () => {
    await downloadLoginHistoryExcel(search);
  };

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>로그인 내역</h1>

        <div className={styles.searchSection}>
          <div className={styles.searchGrid}>
            <div className={styles.searchItem}>
              <label className={styles.label}>권한</label>

              <Select
                name="role"
                value={search.role}
                onChange={handleChange}
                options={roleSelectOptions}
                variant="cancel"
              />
            </div>

            <div className={styles.searchItem}>
              <label className={styles.label}>아이디</label>

              <InputGroup
                name="userId"
                value={search.userId}
                onChange={handleChange}
                placeholder="아이디 입력"
              />
            </div>

            <div className={styles.searchItem}>
              <label className={styles.label}>회사명</label>

              <InputGroup
                name="company"
                value={search.company}
                onChange={handleChange}
                placeholder="회사명 입력"
              />
            </div>

            <div className={styles.searchItem}>
              <label className={styles.label}>이름</label>

              <InputGroup
                name="userName"
                value={search.userName}
                onChange={handleChange}
                placeholder="회사명 입력"
              />
            </div>

            <div className={styles.searchItem}>
              <label className={styles.label}>로그인 날짜</label>

              <InputGroup
                type="date"
                name="loginDt"
                value={search.loginDt}
                onChange={handleChange}
              />
            </div>

            <div className={styles.searchItem}>
              <label className={styles.label}>상태</label>

              <Select
                name="blockYn"
                value={search.blockYn}
                onChange={handleChange}
                options={LOGIN_STATE_OPTIONS}
                variant="cancel"
              />
            </div>
          </div>
        </div>

        <div className={styles.searchButton}>
          <Button text="검색" variant="primary" onClick={handleSearch} />
        </div>

        <div className={styles.frameItemRowButton}></div>

        <Table columns={loginHistoryTableHeaders} data={tableData} />

        <div className={styles.lbuttonGroup}>
          <Button
            variant="success"
            text="EXCEL"
            onClick={handleExcelDownload}
          />
        </div>
      </div>
    </>
  );
};

export default LoginHistory;
