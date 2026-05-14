import styles from "./FirstPage.module.css";
import { useDispatch } from "react-redux";
import { setViewMode } from "../../../../store/slices/surveySlice.js";
import Textarea from "../../../../components/common/textarea/Textarea.jsx";
import InputGroup from "../../../../components/common/inputGroup/InputGroup.jsx";
import Button from "../../../../components/common/button/Button.jsx";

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
        <InputGroup placeholder="설문 제목을 입력하세요." />
        <InputGroup placeholder="설문 부 제목을 입력하세요." />
        <InputGroup placeholder="설문자를 입력하세요. Ex) 주식회사 케이티디에스" />
      </div>

      <div className={styles.dateGroup}>
        <div>
          설문 시작 일자
          <InputGroup type="date" />
        </div>
        <div>
          설문 종료 일자
          <InputGroup type="date" />
        </div>
      </div>

      <div className={styles.inputGroup}>
        <Textarea placeholder="설문 개요를 입력하세요." rows={4} />
      </div>

      <div className={styles.buttonGroup}>
        <Button text="다음" onClick={handleNext} />
      </div>
    </div>
  );
};

export default FirstPage;
