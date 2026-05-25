import { useDispatch, useSelector } from "react-redux";
import FirstPage from "../../../pages/manager/survey/regist/FirstPage.jsx";
import SecondPage from "../../../pages/manager/survey/regist/SecondPage.jsx";
import { useEffect, useRef, useState } from "react";
import { fetchSurveyDetail } from "../../../components/kjg/fetch/surveyFetch.js";
import {
  resetSurveyState,
  setSurveyFields,
  setSurveyInfo,
  setViewMode,
} from "../../../store/slices/surveySlice.js";
import Modal, { InfoModal } from "../../../components/common/Modal/Modal.jsx";
import { useNavigate } from "react-router-dom";
import { registSurvey } from "../../../pages/manager/survey/fetch/surveyFetch.js";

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
  const userInfo = useSelector((state) => state.user.userInfo);
  const surveyFields = useSelector((state) => state.survey.surveyFields);

  useEffect(() => {
    if (surveyInfo.srvyId) {
      const copySurvey = async () => {
        dispatch(setViewMode("firstPage"));
        const copyResult = await fetchSurveyDetail("demand", surveyInfo.srvyId);
        const { fields, ...info } = copyResult.result;

        dispatch(setSurveyInfo(info));
        dispatch(setSurveyFields(fields));
      };

      copySurvey();
    } else {
      dispatch(resetSurveyState());
    }
  }, [surveyInfo.srvyId, dispatch]);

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
    <>
      {viewMode === "firstPage" && <FirstPage />}
      {viewMode === "secondPage" && <SecondPage onSave={onClickSaveHandler} />}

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
    </>
  );
};

export default SurveyRegistLayout;
