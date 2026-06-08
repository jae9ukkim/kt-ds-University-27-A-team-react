import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

const NotFoundPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.code}>404</div>

        <h1 className={styles.title}>요청하신 페이지를 찾을 수 없습니다</h1>

        <p className={styles.desc}>
          입력하신 주소가 잘못되었거나, 페이지가 삭제되었을 수 있습니다.
        </p>

        <div className={styles.divider} />

        <div className={styles.list}>
          <p>• URL 주소를 다시 확인해 주세요</p>
          <p>• 페이지가 이동되었을 수 있습니다</p>
          <p>• 권한이 필요한 페이지일 수 있습니다</p>
        </div>

        <div className={styles.actions}>
          <Link to="/" className={styles.button}>
            메인 페이지로 이동
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
