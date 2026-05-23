import styles from "./SurveyField.module.css";
import { useDispatch } from "react-redux";
import SurveyItem from "./SurveyItem.jsx";
import {
  addSurvey,
  deleteSurveyField,
  updateSurveyField,
} from "../../../../store/slices/surveySlice.js";
import InputGroup from "../../../../components/common/inputGroup/InputGroup.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import Modal from "../../../../components/common/Modal/Modal.jsx";
import { useRef } from "react";

/**
 * SurveyField.jsx
 * 설문 분야 단위 컴포넌트
 * 각 분야는 fieldName(분야 이름)과 surveys(설문 항목 배열)를 가진다.
 * 분야 이름 수정, 분야 삭제, 설문 항목 추가 기능을 제공한다.
 */

const SurveyField = ({ field, fieldIndex }) => {
  const dispatch = useDispatch();
  const dialogRef = useRef();
  const handleDeleteConfirm = () => {
    dispatch(deleteSurveyField({ fieldIndex }));
  };

  return (
    <div className={styles["survey-field"]}>
      <div className={styles["field-header"]}>
        <InputGroup
          placeholder={`${fieldIndex + 1}. 설문 분야를 입력하세요.`}
          value={field.srvyFld}
          onChange={(e) =>
            dispatch(updateSurveyField({ fieldIndex, value: e.target.value }))
          }
        />
        <Button text="삭제" onClick={() => dialogRef.current.showModal()} />
        <Modal
          dialogRef={dialogRef}
          title="삭제 확인"
          onConfirm={handleDeleteConfirm}
          onClose={() => console.log("취소됨")}
        >
          <p>정말로 이 항목을 삭제하시겠습니까?</p>
        </Modal>
      </div>

      {/* 분야 안의 설문 항목들 렌더링 */}
      {field.questions.map((survey, surveyIndex) => (
        <SurveyItem
          key={surveyIndex}
          survey={survey}
          surveyIndex={surveyIndex}
          fieldIndex={fieldIndex}
        />
      ))}
      <button
        className={styles["add-survey-button"]}
        onClick={() => dispatch(addSurvey({ fieldIndex }))}
      >
        + 설문 추가
      </button>
    </div>
  );
};

export default SurveyField;
