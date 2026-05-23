import styles from "./SecondPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import SurveyField from "./SurveyField.jsx";
import {
  addSurveyField,
  resetSurveyState,
  setViewMode,
} from "../../../../store/slices/surveySlice.js";
import Button from "../../../../components/common/button/Button.jsx";
import { registSurvey } from "../fetch/surveyFetch.js";
import Modal, {
  InfoModal,
} from "../../../../components/common/Modal/Modal.jsx";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * SecondPage.jsx
 * 설문 등록의 두 번째 단계: 설문 항목 입력 화면
 * 설문 분야(SurveyField)와 설문 항목(SurveyItem)을 관리하고,
 * 설문 추가/분야 추가/저장/이전 버튼을 제공한다.
 */

const SecondPage = () => {
  const dispatch = useDispatch();

  // Redux store에서 설문 분야 배열을 가져온다.
  // 각 분야 안에는 여러 설문 항목이 포함된다.
  const userInfo = useSelector((state) => state.user.userInfo);
  const surveyInfo = useSelector((state) => state.survey.surveyInfo);
  const surveyFields = useSelector((state) => state.survey.surveyFields);

  const navigate = useNavigate();
  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [confirmHandler, setConfirmHandler] = useState();

  const onClickSaveHandler = () => {
    setModalTitle("설문저장");
    setModalContents("설문을 저장하시겠습니까?");
    setConfirmHandler(() => async () => {
      const registResult = await registSurvey(
        userInfo,
        surveyInfo,
        surveyFields,
      );
      if (registResult.error) {
        alert(registResult.error);
        return;
      }
      setModalTitle("저장결과");

      if (!registResult.result) {
        setModalContents("저장에 실패했습니다");
        setConfirmHandler(() => infoModalRef.current.close);
      } else {
        setModalContents("저장에 성공했습니다");
        setConfirmHandler(() => () => {
          infoModalRef.current.close();
          // slice 초기화
          dispatch(resetSurveyState());
          // navigate(`/admin/survey/${surveyType}/list`);
          navigate(`/admin/survey/demand/list`);
        });
      }
      infoModalRef.current.showModal();
    });
    modalRef.current.showModal();
  };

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

        <button
          className={styles.addFieldButton}
          onClick={() => dispatch(addSurveyField())}
        >
          + 설문 분야 추가
        </button>
      </div>

      <div className={styles.bottomButtons}>
        <Button
          text="이전"
          onClick={() => dispatch(setViewMode("firstPage"))}
        />
        {/* TODO : 구현해야함. */}
        <Button text="저장" onClick={onClickSaveHandler} />
      </div>

      <Modal dialogRef={modalRef} title={modalTitle} onConfirm={confirmHandler}>
        <div>{modalContents}</div>
      </Modal>

      <InfoModal
        dialogRef={infoModalRef}
        title={modalTitle}
        onConfirm={confirmHandler}
      >
        <div>{modalContents}</div>
      </InfoModal>
    </div>
  );
};

export default SecondPage;
