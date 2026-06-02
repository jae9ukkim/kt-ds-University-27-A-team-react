import styles from "../history/LoginHistory.module.css";
import Select from "../../../components/common/Select/Select";
import Table from "../../../components/common/table/Table";
import Button from "../../../components/common/button/Button";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import { useEffect, useState } from "react";
import {
  fetchLoginHistoryList,
  downloadLoginHistoryExcel,
} from "../fetch/fetch.js";
import { useSelector } from "react-redux";

const managerAndUserSelectData = [
  {
    name: "전체보기",
    value: "ROLE_SUPER",
  },
  {
    name: "관리자",
    value: "ROLE_MANAGER",
  },
  {
    name: "일반사용자",
    value: "ROLE_MEMBER",
  },
];
const memberOnlySelectData = [
  {
    name: "일반사용자",
    value: "ROLE_MEMBER",
  },
];
const stateData = [
  {
    name: "전체",
    value: "",
  },
  {
    name: "성공",
    value: "성공",
  },
  {
    name: "실패",
    value: "실패",
  },
  {
    name: "잠금",
    value: "잠금",
  },
];
const tableHeaders = [
  {
    header: "번호",
    key: "id",
  },
  {
    header: "권한",
    key: "role",
  },
  {
    header: "사용자 이름",
    key: "name",
  },
  {
    header: "회사명",
    key: "company",
  },
  {
    header: "상태",
    key: "blockYn",

    render: (item, tableStyles) => (
      <span
        className={`${tableStyles.blockYn} ${tableStyles[getStatusClass(item.blockYn)]}`}
      >
        {item.blockYn}
      </span>
    ),
  },
  {
    header: "로그인시간",
    key: "loginDt",
  },
  {
    header: "로그인IP",
    key: "loginIp",
  },
  {
    header: "누적실패횟수",
    key: "lgnFailCnt",
  },
];
const getStatusClass = (status) => {
  switch (status) {
    case "전체":
      return "";

    case "성공":
      return "success";

    case "실패":
      return "fail";

    case "잠금":
      return "lock";

    default:
      return "default";
  }
};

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
      ? managerAndUserSelectData
      : memberOnlySelectData;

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
  // const data = datas[name];
  // if (!data) {
  //   return <h1>데이터 없음</h1>;
  // }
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
                options={stateData}
                variant="cancel"
              />
            </div>
          </div>
        </div>
        <div className={styles.searchButton}>
          <Button text="검색" variant="primary" onClick={handleSearch} />
        </div>

        <div className={styles.frameItemRowButton}></div>
        <Table columns={tableHeaders} data={tableData} />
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
