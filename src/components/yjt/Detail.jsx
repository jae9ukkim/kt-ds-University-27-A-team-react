import { datas } from "./data/PageData";
import styles from "./css/Detail.module.css";
import Button from "../common/button/Button";
import Table from "../common/table/Table";
import TableDataDetail from "./data/TableDataDetail";
import TableDataSurveyList from "./data/TableDataSurveyList";
const tableHeaders = [
  {
    header: "번호",
    key: "id",
    width: "50px",
  },
  {
    header: "변경자",
    key: "adminName",
    width: "200px",
  },
  {
    header: "변경일",
    key: "mdfDt",
    width: "200px",
  },
  {
    header: "변경사유",
    key: "mdfComment",
    width: "200px",
  },
];
const tableHeadersSurvey = [
  {
    header: "번호",
    key: "id",
    width: "50px",
  },
  {
    header: "참여한 설문조사 현황",
    key: "survey",
    width: "200px",
  },
  {
    header: "설문일시",
    key: "date",
    width: "200px",
  },
];
const Detail = ({ name }) => {
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>{data.title}</h1>
        <div className={styles.bframe}>
          <>
            {name === "userDetail" ? (
              <>
                <div className={styles.frameItem}>
                  <div className={styles.label}>{data.userid}</div>
                  <div className={styles.value}>{data.userid}</div>
                  <div className={styles.label}>{data.companyName}</div>
                  <div className={styles.value}>{data.companyName}</div>
                  <div className={styles.label}>{data.companyCrtDt}</div>
                  <div className={styles.value}>{data.companyCrtDt}</div>
                </div>
                <div className={styles.frameItem}>
                  <div className={styles.label}>{data.userName}</div>
                  <div className={styles.value}>{data.userName}</div>
                  <div className={styles.label}>{data.email}</div>
                  <div className={styles.value}>{data.email}</div>
                  <div className={styles.label}>{data.userCrtDt}</div>
                  <div className={styles.value}>{data.userCrtDt}</div>
                </div>
                <div className={styles.frameItem}>
                  <div className={styles.label}>{data.lastMdf}</div>
                  <div className={styles.value}>{data.lastMdf}</div>
                  <div className={styles.label}>{data.deleteDate}</div>
                  <div className={styles.value}>{data.deleteDate}</div>
                  <div className={styles.label}>{data.deleteComment}</div>
                  <div className={styles.value}>{data.deleteComment}</div>
                </div>
              </>
            ) : (
              <>
                {/* <div className={styles.frameItem}>
                  <div className={styles.label}>{data.admin}</div>
                  <div className={styles.value}>{data.admin}</div>
                  <div className={styles.label}>{data.companyName}</div>
                  <div className={styles.value}>{data.companyName}</div>
                  <div className={styles.label}>{data.companyCrtDt}</div>
                  <div className={styles.value}>{data.companyCrtDt}</div>
                </div> */}
                <div className={styles.frameItem}>
                  <div className={styles.label}>{data.adminName}</div>
                  <input
                    className={styles.value}
                    placeholder={data.adminName}
                  ></input>
                  <div className={styles.label}>{data.email}</div>
                  <input
                    className={styles.value}
                    placeholder={data.email}
                  ></input>
                  <div className={styles.label}>{data.adminCrtDt}</div>
                  <div className={styles.value}>{data.adminCrtDt}</div>
                </div>
                <div className={styles.frameItem}>
                  <div className={styles.label}>{data.lastMdf}</div>
                  <div className={styles.value}>{data.lastMdf}</div>
                  <div className={styles.label}>{data.unableDate}</div>
                  <div className={styles.value}>{data.unableDate}</div>
                  <div className={styles.label}>{data.unableComment}</div>
                  <div className={styles.value}>{data.unableComment}</div>
                </div>
              </>
            )}
          </>
        </div>
        <Table columns={tableHeaders} data={TableDataDetail} />
        <div className={styles.buttonGroup}>
          {name === "managerDetail" ? (
            <>
              <Button variant="primary" text="초기화" />
              <Button variant="outline" text="비활성화" />
              <Button variant="success" text="저장" />
            </>
          ) : (
            <>
              <Button variant="primary" text="초기화" />
              <Button variant="danger" text="삭제" />
            </>
          )}
        </div>
      </div>
      {name === "userDetail" && (
        <>
          <div className={styles.wrapper}>
            <h1 className={styles.alignCenter}>{data.userName}설문이력</h1>
            <Table columns={tableHeadersSurvey} data={TableDataSurveyList} />
          </div>
        </>
      )}
    </>
  );
};
export default Detail;
