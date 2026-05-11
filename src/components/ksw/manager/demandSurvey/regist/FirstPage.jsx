import styles from "./css/FirstPage.module.css";
import { useDispatch } from "react-redux";
import { setViewMode } from "../../store/slices/surveySlice.js";

/**
 * FirstPage.jsx
 * 설문 등록의 첫 단계: 기본 정보 입력 화면
 * 제목, 부제목, 설문자, 시작/종료일, 개요를 입력하고
 * "다음" 버튼을 누르면 SecondPage로 이동한다.
 */

const FirstPage = () => {
  const dispatch = useDispatch();

  // "다음" 버튼 클릭 시 viewMode를 secondPage로 변경
  const handleNext = () => {
    dispatch(setViewMode("secondPage"));
  };

  return (
    <div className={styles.firstPage}>
      <h2 className={styles.title}>새 설문 등록</h2>

      <div className={styles.inputGroup}>
        <input placeholder="설문 제목을 입력하세요." />
        <input placeholder="설문 부 제목을 입력하세요." />
        <input placeholder="설문자를 입력하세요. Ex) 주식회사 케이티디에스" />
      </div>

      <div className={styles.dateGroup}>
        <input type="date" placeholder="설문 시작 일자" />
        <input type="date" placeholder="설문 종료 일자" />
      </div>

      <div className={styles.inputGroup}>
        <textarea placeholder="설문 개요를 입력하세요." rows={4} />
      </div>

      <div className={styles.buttonGroup}>
        <button onClick={handleNext}>다음</button>
      </div>
    </div>
  );
};

export default FirstPage;
