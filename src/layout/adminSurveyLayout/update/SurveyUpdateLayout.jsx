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
import { useNavigate, useParams } from "react-router-dom";
import Modal, { InfoModal } from "../../../components/common/Modal/Modal.jsx";
import { updateSurvey } from "../../../pages/manager/survey/fetch/surveyFetch.js";

/**
 * 설문 등록 메인 컴포넌트
 * FirstPage(기본 정보 입력)와
 * SecondPage(설문 항목 입력)를 전환하는 역할을 담당한다.
 */

const SurveyUpdateLayout = () => {
  const { surveyType, surveyId } = useParams();
  // Redux store에서 현재 화면 모드를 가져온다.
  // viewMode 값은 "firstPage" 또는 "secondPage"로 설정된다.
  const viewMode = useSelector((state) => state.survey.viewMode);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [confirmHandler, setConfirmHandler] = useState();
  const userInfo = useSelector((state) => state.user.userInfo);
  const surveyInfo = useSelector((state) => state.survey.surveyInfo);
  const surveyFields = useSelector((state) => state.survey.surveyFields);

  useEffect(() => {
    const getSurvey = async () => {
      dispatch(setViewMode("firstPage"));
      const result = await fetchSurveyDetail(surveyType, surveyId);
      const { fields, ...info } = result.result;

      dispatch(setSurveyInfo(info));
      dispatch(setSurveyFields(fields));
    };

    getSurvey();

    dispatch(resetSurveyState());
  }, [surveyId, surveyType]);

  const onClickSaveHandler = () => {
    setModalTitle("설문저장");
    setModalContents("설문을 저장하시겠습니까?");
    setConfirmHandler(() => async () => {
      const updateResult = await updateSurvey(
        userInfo,
        surveyInfo,
        surveyFields,
      );
      if (updateResult.error) {
        alert(updateResult.error);
        return;
      }
      setModalTitle("저장결과");

      if (!updateResult.result) {
        setModalContents("저장에 실패했습니다");
        setConfirmHandler(() => infoModalRef.current.close);
      } else {
        setModalContents("저장에 성공했습니다");
        setConfirmHandler(() => () => {
          infoModalRef.current.close();
          // slice 초기화
          dispatch(resetSurveyState());
          navigate(`/admin/survey/${surveyType}/surveyView/${surveyId}`);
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

export default SurveyUpdateLayout;
