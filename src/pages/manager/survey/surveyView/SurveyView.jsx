import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../../../../components/common/button/Button";
import surveyStyles from "../Survey.module.css";
import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import InputGroup from "../../../../components/common/inputGroup/InputGroup";
import Modal, { InfoModal } from "../../../../components/common/Modal/Modal";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  fetchSurveyDetail,
  fetchDeleteSurvey,
  fetchUpdateSurveyState,
} from "../fetch/surveyFetch";

const SurveyView = () => {
  const { surveyType, surveyId } = useParams();

  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [surveyState, setSurveyState] = useState("");
  const [confirmHandler, setConfirmHandler] = useState();
  const [error, setError] = useState();
  const [surveyData, setSurveyData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const loadSurveyDetail = async () => {
      const fetchResult = await fetchSurveyDetail(surveyType, surveyId);

      if (fetchResult.error) {
        setError(fetchResult.error);
      } else {
        setSurveyState(fetchResult.result.state);
        setSurveyData(fetchResult.result);
      }
    };

    loadSurveyDetail();
  }, [surveyType, surveyId]);

  const {
    srvyTtl,
    questionCnt,
    estmTime,
    totalCnt,
    participantCnt,
    participationRate,
    bgngDt,
    endDt,
    surveyPeriod,
    regDt,
    regUser,
    mdfDt,
    mdfUser,
    state,
    fields,
  } = surveyData;

  const surveyDeleteHandler = () => {
    setModalTitle("설문삭제");
    setModalContents("설문을 삭제하시겠습니까?");
    setConfirmHandler(() => async () => {
      const result = await fetchDeleteSurvey(surveyType, surveyId);
      if (result.error) {
        alert(result.error);
      }
      setModalTitle("삭제결과");

      if (!result.result) {
        setModalContents("삭제에 실패했습니다");
        setConfirmHandler(() => infoModalRef.current.close);
      } else {
        setModalContents("삭제에 성공했습니다");
        setConfirmHandler(() => () => {
          infoModalRef.current.close();
          navigate(`/manager/survey/${surveyType}/list`);
        });
      }
      infoModalRef.current.showModal();
    });

    modalRef.current.showModal();
  };

  const onClickChangeStateHandler = () => {
    let nextState;
    const originState = surveyState;
    setModalTitle("작성 상태 변경");

    if (surveyState === "완료") {
      return;
    } else if (surveyState === "작성중") {
      nextState = "진행중";
    } else if (surveyState === "진행중") {
      nextState = "완료";
    }
    setModalContents(`작성 상태를 ${nextState}(으)로 변경하시겠습니까?`);

    // modalRef.current.close();
    setConfirmHandler(() => async () => {
      setSurveyState(nextState);
      const fetchResult = await fetchUpdateSurveyState(
        surveyType,
        surveyId,
        nextState,
      );

      if (!fetchResult.result) {
        setModalContents("변경에 실패했습니다");
        setConfirmHandler(() => () => {
          infoModalRef.current.close();
          setSurveyState(originState);
        });
        infoModalRef.current.showModal();
      }
    });
    modalRef.current.showModal();
  };

  return (
    <div className={surveyStyles.container}>
      <div className={`flex ${surveyStyles.surveyViewTitle}`}>
        <div>
          <h1>{srvyTtl}</h1>
        </div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 문항 수</div>
        <div>{questionCnt}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>예상 완료 시간</div>
        <div>{estmTime}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>참여율(참여자 수/전체 대상자 수)</div>
        <div>
          {participationRate ? participationRate : "-"} ({participantCnt}/
          {totalCnt})
        </div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 기간</div>
        <div>{`${bgngDt} ~ ${endDt} (${surveyPeriod}일)`}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 등록자</div>
        <div>{regUser}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 등록일</div>
        <div>{regDt}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 수정자</div>
        <div>{mdfUser}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 수정일</div>
        <div>{mdfDt}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 신청 기관</div>
        <div></div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>등록 설문</div>
        <div>
          {fields?.map(({ srvyFld, srvyFldId, questions }) => (
            <Fragment key={srvyFldId}>
              <div>{srvyFld}</div>
              {questions.map(
                ({ qitemNo, srvyQitem, inputType, options, requiredYn }) => (
                  <SurveyQuestionLayout
                    key={qitemNo}
                    number={qitemNo}
                    question={srvyQitem}
                    required={requiredYn}
                  >
                    <InputGroup
                      // key={options.optionVal}
                      type={inputType}
                      name={`question-${qitemNo}`}
                      options={options || []}
                    />
                  </SurveyQuestionLayout>
                ),
              )}
            </Fragment>
          ))}
        </div>
      </div>
      <div className={`flex ${surveyStyles.surveyButtons}`}>
        <div>
          <Button
            variant="outline"
            text={surveyState}
            onClick={onClickChangeStateHandler}
          />
        </div>
        {surveyState === "작성중" && (
          <>
            <div>
              <Link to={`/manager/survey/${surveyType}/update/${surveyId}`}>
                <Button text={"수정"} />
              </Link>
            </div>
            <div>
              <Button
                text={"삭제"}
                variant="danger"
                onClick={surveyDeleteHandler}
              />
            </div>
          </>
        )}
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

export default SurveyView;
