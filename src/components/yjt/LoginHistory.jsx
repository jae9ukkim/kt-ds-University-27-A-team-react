import { datas } from "./data/PageData";
import { SelectData } from "../common/Select/SelectData";
import TableData from "./data/TableData";
import styles from "./css/LoginHistory.module.css";
import Select from "../common/Select/Select";
import Table from "../common/table/Table";
import Button from "../common/button/Button";
// 상태 스타일 함수
const getStatusClass = (status) => {
  switch (status) {
    case "일반":
      return "progress";

    case "계정잠금":
      return "wait";

    case "로그인성공":
      return "complete";

    default:
      return "expired";
  }
};
const LoginHistory = ({ name }) => {
  const adminAndUserSelectData = [
    {
      value: "관리자",
    },
    {
      value: "사용자",
    },
  ];
  const stateData = [
    {
      value: "성공",
    },
    {
      value: "실패",
    },
    {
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
      key: "userName",
    },
    {
      header: "회사명",
      key: "company",
    },
    {
      header: "상태",
      key: "status",

      render: (item, tableStyles) => (
        <span
          className={`${tableStyles.status} ${tableStyles[getStatusClass(item.status)]}`}
        >
          {item.status}
        </span>
      ),
    },
    {
      header: "로그인시간",
      key: "loginTime",
    },
    {
      header: "누적실패횟수",
      key: "failCount",
    },
    {
      header: "실패사유",
      key: "failComent",
    },
  ];

  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.h1text}>{data.title}</h1>

        <div className={styles.lframe}>
          {/* <select className="log-searchBox" name="" id="">
          <option value="관리자">관리자</option>
          <option value="사용자">사용자</option>
        </select> */}
          <Select options={adminAndUserSelectData} variant="cancel" />
          <div className={styles.logframe}>
            <div className={styles.logtopframe}>
              <label>아이디</label>
              <input className={styles.loginput} type="text" />
            </div>
            <div className={styles.logtopframe}>
              <label for="company">회사명</label>
              <input
                className={styles.loginput}
                list="companyOptions"
                id="company"
                name="company"
              />
              <Select options={SelectData} variant="cancel" />
              <datalist id="companyOptions">
                <option value="KT" />
                <option value="KTDS" />
                <option value="SKT" />
              </datalist>
            </div>
          </div>
        </div>
        <div className={styles.lframe}>
          <div>
            <label>로그인날짜</label>
            <input type="date" />
          </div>
          <div>
            <label>결과</label>
            <Select options={stateData} variant="cancel" />
          </div>
        </div>
        <div className={styles.searchButton}>
          <Button text="검색" variant="primary" />
        </div>
        <Table columns={tableHeaders} data={TableData} />
        <div className={styles.lbuttonGroup}>
          <Button variant="success" text="EXCEL" />
        </div>
      </div>
    </>
  );
};
export default LoginHistory;
