import styles from "./css/SurveyItem.module.css";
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
} from "../../store/slices/surveySlice";
import InputGroup from "../../../../common/inputGroup/InputGroup.jsx";
import Button from "../../../../common/button/Button.jsx";
import Select from "../../../../common/Select/Select.jsx";

/**
 * SurveyItem.jsx
 * 설문 항목 단위 컴포넌트
 * 질문 입력, 항목 삭제, 유형 선택(척도형/입력형/선택형), 필수 여부 선택,
 * 척도형 옵션 관리, 선택형 옵션 관리 기능을 제공한다.
 */

const category = [
  {
    value: "",
  },
  {
    name: "척도형",
    value: "scale",
  },
  {
    name: "입력형",
    value: "input",
  },
  {
    name: "선택형",
    value: "select",
  },
];

const SurveyItem = ({ survey, surveyIndex, fieldIndex }) => {
  const dispatch = useDispatch();

  return (
    <div
      className={
        survey.category === "select"
          ? styles["select-type"]
          : survey.category === "input"
            ? styles["input-type"]
            : styles["scale-type"]
      }
    >
      <div className="survey-item">
        <InputGroup
          placeholder="설문을 입력하세요."
          value={survey.question}
          onChange={(e) =>
            dispatch(
              updateSurvey({ fieldIndex, surveyIndex, value: e.target.value }),
            )
          }
        />
        <Button
          text="삭제"
          onClick={() => dispatch(deleteSurvey({ fieldIndex, surveyIndex }))}
        />

        <Select
          value={survey.category}
          onChange={(e) =>
            dispatch(
              updateSurveyCategory({
                fieldIndex,
                surveyIndex,
                value: e.target.value,
              }),
            )
          }
          options={category}
          variant="cancel"
        />
        {/* <select
          value={survey.category}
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
          <option value="scale">척도형</option>
          <option value="input">입력형</option>
          <option value="select">선택형</option>
        </select> */}

        <select
          value={survey.required}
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
          <option value="required">필수</option>
          <option value="optional">선택</option>
        </select>

        {survey.category === "scale" && (
          <div className={styles.scaleType}>
            <div className={styles.scaleHeader}>
              <div className={styles.label}>척도수</div>
              <InputGroup
                type="number"
                min="1"
                value={survey.scaleCount.length}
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
              {survey.scaleCount.map((count, optionIndex) => (
                <InputGroup
                  key={optionIndex}
                  type="text"
                  value={count}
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

        {survey.category === "select" && (
          <div className={styles.selectType}>
            <Button
              text="선택 값 추가"
              onClick={() =>
                dispatch(addSelectOption({ fieldIndex, surveyIndex }))
              }
            />
            {survey.selectCount.map((selectValue, optionIndex) => (
              <div key={optionIndex} className={styles.selectOption}>
                <InputGroup
                  type="text"
                  value={selectValue}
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
