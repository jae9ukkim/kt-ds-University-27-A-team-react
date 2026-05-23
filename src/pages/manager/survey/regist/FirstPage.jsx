import styles from "./FirstPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  setEstmTime,
  setSurveyBeginningDate,
  setSurveyEndDate,
  setSurveyOutline,
  setSurveySubTitle,
  setSurveyTitle,
  setSurveyUser,
  setViewMode,
} from "../../../../store/slices/surveySlice.js";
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
  const surveyInfo = useSelector((state) => state.survey.surveyInfo);
  // "다음" 버튼 클릭 시 viewMode를 secondPage로 변경
  const handleNext = () => {
    dispatch(setViewMode("secondPage"));
  };

  return (
    <div className={styles.firstPage}>
      <h2 className={styles.title}>새 설문 등록</h2>

      <div className={styles.inputGroup}>
        <InputGroup
          name={"srvyTtl"}
          placeholder="설문 제목을 입력하세요."
          value={surveyInfo.srvyTtl}
          onChange={(e) => dispatch(setSurveyTitle(e.target.value))}
        />
        <InputGroup
          name={"survySbttl"}
          placeholder="설문 부 제목을 입력하세요."
          value={surveyInfo.srvySbttl}
          onChange={(e) => dispatch(setSurveySubTitle(e.target.value))}
        />
        <InputGroup
          name={"srvyUser"}
          placeholder="설문자를 입력하세요. Ex) 주식회사 케이티디에스"
          value={surveyInfo.srvyUser}
          onChange={(e) => dispatch(setSurveyUser(e.target.value))}
        />
        <InputGroup
          type="number"
          name={"estmTime"}
          placeholder="예상 완료 시간을 입력하세요."
          value={surveyInfo.estmTime}
          onChange={(e) => dispatch(setEstmTime(e.target.value))}
        />
      </div>

      <div className={styles.dateGroup}>
        <div>
          설문 시작 일자
          <InputGroup
            name="bgngDt"
            type="date"
            value={surveyInfo.bgngDt}
            onChange={(e) => dispatch(setSurveyBeginningDate(e.target.value))}
          />
        </div>
        <div>
          설문 종료 일자
          <InputGroup
            name="endDt"
            type="date"
            value={surveyInfo.endDt}
            onChange={(e) => dispatch(setSurveyEndDate(e.target.value))}
          />
        </div>
      </div>

      <div className={styles.inputGroup}>
        <Textarea
          name="srvyOtln"
          placeholder="설문 개요를 입력하세요."
          value={surveyInfo.srvyOtln}
          rows={4}
          onChange={(e) => dispatch(setSurveyOutline(e.target.value))}
        />
      </div>

      <div className={styles.buttonGroup}>
        <Button text="다음" onClick={handleNext} />
      </div>
    </div>
  );
};

export default FirstPage;
