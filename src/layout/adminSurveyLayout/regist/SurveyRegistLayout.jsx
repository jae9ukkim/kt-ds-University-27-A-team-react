import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FirstPage from "../../../pages/manager/survey/regist/FirstPage.jsx";
import SecondPage from "../../../pages/manager/survey/regist/SecondPage.jsx";
import Modal, { InfoModal } from "@common/Modal/Modal.jsx";
import { fetchSurveyDetail, registSurvey } from "@api/surveyManagerFetch.js";
import {
  resetSurveyState,
  setIsSubmitted,
  setOriginSurveyId,
  setSurveyFields,
  setSurveyInfo,
  setViewMode,
} from "@slices/surveySlice.js";

/**
 * 설문 등록 메인 컴포넌트
 * FirstPage(기본 정보 입력)와
 * SecondPage(설문 항목 입력)를 전환하는 역할을 담당한다.
 */

const SurveyRegistLayout = () => {
  // Redux store에서 현재 화면 모드를 가져온다.
  // viewMode 값은 "firstPage" 또는 "secondPage"로 설정된다.
  const viewMode = useSelector((state) => state.survey.viewMode);
  const dispatch = useDispatch();
  const surveyInfo = useSelector((state) => state.survey.surveyInfo);

  const navigate = useNavigate();
  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [confirmHandler, setConfirmHandler] = useState();
  const [infoConfirmHandler, setInfoConfirmHandler] = useState();
  const surveyFields = useSelector((state) => state.survey.surveyFields);
  const { surveyType } = useParams();

  useEffect(() => {
    if (surveyInfo.srvyId) {
      const copySurvey = async () => {
        dispatch(setViewMode("firstPage"));
        const copyResult = await fetchSurveyDetail(
          surveyType,
          surveyInfo.srvyId,
        );
        const { fields, ...info } = copyResult.result;

        dispatch(setSurveyInfo(info));
        dispatch(setOriginSurveyId(surveyInfo.srvyId));
        dispatch(setSurveyFields(fields));
      };

      copySurvey();
    } else {
      dispatch(resetSurveyState());
    }
  }, [surveyInfo.srvyId, dispatch]);

  const onClickSaveHandler = () => {
    if (checkValidation()) {
      setModalContents("설문을 완성해 주세요");
      infoModalRef.current.showModal();
      return;
    } else {
      setModalTitle("설문저장");
      setModalContents("설문을 저장하시겠습니까?");
      setConfirmHandler(() => async () => {
        const registResult = await registSurvey(
          surveyType,
          surveyInfo,
          surveyFields,
        );

        if (registResult.error) {
          alert(registResult.error[0].defaultMessage);
          return;
        }
        setModalTitle("저장결과");

        if (!registResult.result) {
          setModalContents("저장에 실패했습니다");
          setInfoConfirmHandler(() => infoModalRef.current.close);
        } else {
          setModalContents("저장에 성공했습니다");
          setInfoConfirmHandler(() => () => {
            infoModalRef.current.close();
            // slice 초기화
            dispatch(resetSurveyState());

            navigate(`/manager/survey/${surveyType}/list`);
          });
        }
        infoModalRef.current.showModal();
      });
      modalRef.current.showModal();
    }
  };

  const checkValidation = () => {
    dispatch(setIsSubmitted());
    return hasEmptyState(surveyInfo) || hasEmptyState(surveyFields);
  };

  const hasEmptyState = (data) => {
    if (data === null || data === undefined) {
      return true;
    }

    if (typeof data === "string") {
      return data.trim() === "";
    }

    if (typeof data === "number" || typeof data === "boolean") {
      return false;
    }

    if (Array.isArray(data)) {
      return data.some((item) => hasEmptyState(item));
    }

    if (typeof data === "object" && data !== null) {
      return Object.entries(data)
        .filter(
          ([key, value]) =>
            key !== "srvyId" && key !== "answers" && key !== "orgnSrvyId",
        )
        .some(([key, value]) => hasEmptyState(value));
    }

    return false;
  };

  return (
    <>
      {viewMode === "firstPage" && <FirstPage />}
      {viewMode === "secondPage" && <SecondPage onSave={onClickSaveHandler} />}

      <Modal dialogRef={modalRef} title={modalTitle} onConfirm={confirmHandler}>
        <div>{modalContents}</div>
      </Modal>

      <InfoModal
        dialogRef={infoModalRef}
        title={modalTitle}
        onConfirm={infoConfirmHandler}
      >
        <div>{modalContents}</div>
      </InfoModal>
    </>
  );
};

export default SurveyRegistLayout;
