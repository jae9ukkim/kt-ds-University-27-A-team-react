import { datas } from "./data/PageData";
import styles from "./css/List.module.css";
import { Link } from "react-router-dom";
import Button from "../common/button/Button";
import Table from "../common/table/Table";
import Select from "../common/Select/Select";
import Pagination from "../common/pagination/Pagination";
import { useState } from "react";
import TableData from "./data/TableDataList.js";
import InputGroup from "../common/inputGroup/InputGroup.jsx";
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
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  const tableHeaders = [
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
    {
      header: "이메일",
      key: "email",
    },
    {
      header: "등록일",
      key: "crtDt",
    },
    {
      header: "마지막수정일",
      key: "lastMdfyDt",
    },
    {
      header: "등록자",
      key: "crtName",
    },
    {
      header: "마지막수정자",
      key: "lastMdfyName",
    },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; // 한 페이지에 10개씩 보여줌

  // 현재 페이지 데이터 계산
  const startIndex = (currentPage - 1) * itemPerPage;
  const currentData = TableData.slice(startIndex, startIndex + itemPerPage);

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
        <Table columns={tableHeaders} data={currentData} />
        <div className={styles.pagination}>
          <Pagination
            totalItems={data.length}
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
