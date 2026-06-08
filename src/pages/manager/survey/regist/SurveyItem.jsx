import styles from "./SurveyItem.module.css";

import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import Modal from "@common/Modal/Modal.jsx";
import Button from "@common/button/Button.jsx";
import Select from "@common/Select/Select.jsx";
import Message from "@common/message/Message.jsx";
import InputGroup from "@common/inputGroup/InputGroup.jsx";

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
} from "@slices/surveySlice.js";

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
  const isSubmitted = useSelector((state) => state.survey.isSubmitted);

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
      <div className={styles.surveyItem}>
        {isSubmitted && !survey.srvyQitem && (
          <Message message="설문을 입력하세요" color="red" />
        )}
        {isSubmitted && !survey.qitemTypeName && (
          <Message message="설문유형을 선택하세요" color="red" />
        )}
        <div className={styles.itemHeader}>
          <div className={styles.itemContent}>
            <InputGroup
              placeholder={`${fieldIndex + 1}.${surveyIndex + 1} 설문을 입력하세요.`}
              value={survey.srvyQitem}
              onChange={(e) =>
                dispatch(
                  updateSurvey({
                    fieldIndex,
                    surveyIndex,
                    value: e.target.value,
                  }),
                )
              }
            />
          </div>
          <div className={styles.itemOption}>
            <Select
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
              options={[
                { value: "", name: "유형 선택" },
                { value: "척도형", name: "척도형" },
                { value: "입력형", name: "입력형" },
                { value: "선택형", name: "선택형" },
                { value: "다중선택형", name: "다중선택형" },
              ]}
            />

            <Select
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
              options={[
                { value: "Y", name: "필수" },
                { value: "N", name: "선택" },
              ]}
            />
            <Button
              text="삭제"
              variant="cancel"
              onClick={() => dialogRef.current.showModal()}
            />
            <Modal
              dialogRef={dialogRef}
              title="삭제 확인"
              onConfirm={handleDeleteConfirm}
              onClose={() => console.log("취소됨")}
            >
              <p>정말로 이 항목을 삭제하시겠습니까?</p>
            </Modal>
          </div>
        </div>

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
                <>
                  {isSubmitted && !count.srvyOption && (
                    <Message message="선택값을 입력하세요" color="red" />
                  )}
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
                </>
              ))}
            </div>
          </div>
        )}

        {survey.qitemTypeName === "선택형" && (
          <div className={styles.selectType}>
            {survey.options.map((selectValue, optionIndex) => (
              <>
                {isSubmitted && !selectValue.srvyOption && (
                  <Message message="선택값을 입력하세요" color="red" />
                )}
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
                    variant="cancel"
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
              </>
            ))}
            <Button
              text="+ 선택 값 추가"
              variant="outline"
              onClick={() =>
                dispatch(addSelectOption({ fieldIndex, surveyIndex }))
              }
            />
          </div>
        )}

        {survey.qitemTypeName === "다중선택형" && (
          <div className={styles.multipleSelectType}>
            {survey.options.map((selectValue, optionIndex) => (
              <>
                {isSubmitted && !selectValue.srvyOption && (
                  <Message message="선택값을 입력하세요" color="red" />
                )}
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
                    variant="cancel"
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
              </>
            ))}
            <Button
              text="+ 선택 값 추가"
              variant="outline"
              onClick={() =>
                dispatch(addSelectOption({ fieldIndex, surveyIndex }))
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyItem;
