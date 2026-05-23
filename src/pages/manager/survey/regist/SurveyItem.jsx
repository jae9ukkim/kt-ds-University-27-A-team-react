import styles from "./SurveyItem.module.css";
import { useDispatch } from "react-redux";
import {
  addSelectOption,
  deleteSelectOption,
  deleteSurvey,
  setScaleCount,
  updateScaleOption,
  updateSelectOption,
  updateSurvey,
  updateSurveyCategory,
  updateSurveyRequired,
} from "../../../../store/slices/surveySlice.js";
import InputGroup from "../../../../components/common/inputGroup/InputGroup.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import { useRef } from "react";
import Modal from "../../../../components/common/Modal/Modal.jsx";

/**
 * SurveyItem.jsx
 * 설문 항목 단위 컴포넌트
 * 질문 입력, 항목 삭제, 유형 선택(척도형/입력형/선택형), 필수 여부 선택,
 * 척도형 옵션 관리, 선택형 옵션 관리 기능을 제공한다.
 */

const SurveyItem = ({ survey, surveyIndex, fieldIndex }) => {
  const dispatch = useDispatch();
  const dialogRef = useRef();
  const handleDeleteConfirm = () => {
    dispatch(deleteSurvey({ fieldIndex, surveyIndex }));
  };

  return (
    <div
      className={
        survey.qitemTypeName === "선택형"
          ? styles["select-type"]
          : survey.qitemTypeName === "입력형"
            ? styles["input-type"]
            : styles["scale-type"]
      }
    >
      <div className="survey-item">
        <InputGroup
          placeholder="설문을 입력하세요."
          value={survey.srvyQitem}
          onChange={(e) =>
            dispatch(
              updateSurvey({ fieldIndex, surveyIndex, value: e.target.value }),
            )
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
        {/* TODO : Select Component와 styles 맞추기. */}
        <select
          value={survey.qitemTypeName}
          onChange={(e) =>
            dispatch(
              updateSurveyCategory({
                fieldIndex,
                surveyIndex,
                value: e.target.value,
              }),
            )
          }
        >
          <option value="">유형 선택</option>
          <option value="척도형">척도형</option>
          <option value="입력형">입력형</option>
          <option value="선택형">선택형</option>
        </select>

        <select
          value={survey.requiredYn}
          onChange={(e) =>
            dispatch(
              updateSurveyRequired({
                fieldIndex,
                surveyIndex,
                value: e.target.value,
              }),
            )
          }
        >
          <option value="Y">필수</option>
          <option value="N">선택</option>
        </select>

        {survey.qitemTypeName === "척도형" && (
          <div className={styles.scaleType}>
            <div className={styles.scaleHeader}>
              <div className={styles.label}>척도수</div>
              <InputGroup
                type="number"
                min="1"
                value={survey.options.length}
                onChange={(e) =>
                  dispatch(
                    setScaleCount({
                      fieldIndex,
                      surveyIndex,
                      count: Number(e.target.value),
                    }),
                  )
                }
              />
            </div>

            <div className={styles.scaleOptions}>
              <div className={styles.label}>척도 선택안</div>
              {survey.options.map((count, optionIndex) => (
                <InputGroup
                  key={optionIndex}
                  type="text"
                  value={count.srvyOption}
                  onChange={(e) =>
                    dispatch(
                      updateScaleOption({
                        fieldIndex,
                        surveyIndex,
                        optionIndex,
                        value: e.target.value,
                      }),
                    )
                  }
                />
              ))}
            </div>
          </div>
        )}

        {survey.qitemTypeName === "선택형" && (
          <div className={styles.selectType}>
            <Button
              text="선택 값 추가"
              onClick={() =>
                dispatch(addSelectOption({ fieldIndex, surveyIndex }))
              }
            />
            {survey.options.map((selectValue, optionIndex) => (
              <div key={optionIndex} className={styles.selectOption}>
                <InputGroup
                  type="text"
                  value={selectValue.srvyOption}
                  onChange={(e) =>
                    dispatch(
                      updateSelectOption({
                        fieldIndex,
                        surveyIndex,
                        optionIndex,
                        value: e.target.value,
                      }),
                    )
                  }
                />
                <Button
                  text="X"
                  onClick={() =>
                    dispatch(
                      deleteSelectOption({
                        fieldIndex,
                        surveyIndex,
                        optionIndex,
                      }),
                    )
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyItem;
