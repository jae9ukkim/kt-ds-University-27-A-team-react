import styles from "./SecondPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import SurveyField from "./SurveyField.jsx";
import {
  addSurveyField,
  setViewMode,
} from "../../../../store/slices/surveySlice.js";
import Button from "../../../../components/common/button/Button.jsx";

/**
 * SecondPage.jsx
 * 설문 등록의 두 번째 단계: 설문 항목 입력 화면
 * 설문 분야(SurveyField)와 설문 항목(SurveyItem)을 관리하고,
 * 설문 추가/분야 추가/저장/이전 버튼을 제공한다.
 */

const SecondPage = ({ onSave }) => {
  const dispatch = useDispatch();

  // Redux store에서 설문 분야 배열을 가져온다.
  // 각 분야 안에는 여러 설문 항목이 포함된다.
  const surveyFields = useSelector((state) => state.survey.surveyFields);

  return (
    <div className={styles.secondPage}>
      {/* 설문 분야(SurveyField)들을 순회하며 렌더링 */}
      {surveyFields.map((field, fieldIndex) => (
        <SurveyField key={fieldIndex} field={field} fieldIndex={fieldIndex} />
      ))}

      <div className={styles.addButtons}>
        {/* <button
          className={styles.addSurveyButton}
          onClick={() =>
            dispatch(addSurvey({ fieldIndex: surveyFields.length - 1 }))
          }
        >
          + 설문 추가
        </button> */}

        <Button
          className={styles.addFieldButton}
          variant="outline"
          text={"+ 설문 분야 추가"}
          onClick={() => dispatch(addSurveyField())}
        />
      </div>

      <div className={styles.bottomButtons}>
        <Button
          text="이전"
          onClick={() => dispatch(setViewMode("firstPage"))}
        />
        {/* TODO : 구현해야함. */}
        <Button variant="success" text="저장" onClick={onSave} />
      </div>
    </div>
  );
};

export default SecondPage;
