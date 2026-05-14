import Button from "../common/button/Button";
import styles from "./css/ManagerMyPage.module.css";
import { datas } from "./data/PageData";

const ManagerMyPage = ({ name }) => {
  const data = datas[name];
  if (!data) {
    return <h1>데이터 없음</h1>;
  }
  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.ipWrapper}>
          <h1 className={styles.alignCenter}>{data.title}</h1>
          <div className={styles.bframe}>
            <div className={styles.frameItem}>
              <div className={styles.label}>{data.id}</div>
              <input className={styles.value} placeholder={data.id} disabled />
            </div>
            <div className={styles.frameItem}>
              <div className={styles.label}>{data.email}</div>
              <input
                className={styles.value}
                placeholder={data.email}
                disabled
              />
            </div>
          </div>
          <div className={styles.buttonGroup}>
            {name === "superManagerMyPage" ? (
              <>
                <Button variant="outline" text="비밀번호 초기화" />
                <Button variant="primary" text="저장" />
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>{data.title2}</h1>
        <div className={styles.ipWrapper}>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="아이피를 입력하세요  ex : 192.168.0.1"
              className="input"
            />
            <Button variant="outline" text="추가" />
          </div>
          <div className={styles.ipWrapper2}></div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
          <div className={styles.searchGroup}>
            <input
              type="text"
              placeholder="203.211.42.2"
              className="input"
              disabled
            />
            <Button variant="danger" text="삭제" />
          </div>
        </div>
      </div>
    </>
  );
};
export default ManagerMyPage;
