import fieldStepStyles from "../../../../pages/member/survey/surveyDetailPage/SurveyProgress.module.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "@common/button/Button";
import surveyStyles from "../Survey.module.css";
import SurveyQuestionLayout from "../../../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import InputGroup from "@common/inputGroup/InputGroup";
import Modal, { InfoModal } from "@common/Modal/Modal";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  fetchSurveyDetail,
  fetchDeleteSurvey,
  fetchUpdateSurveyState,
} from "@api/surveyManagerFetch";

import Textarea from "@common/textarea/Textarea";
import { useSurveyStep } from "../../../../hooks/useSurveyStep";
import { QUESTION_TYPE } from "../../../../utils/surveyConstants";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";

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
  const goBack = () => navigate(-1);

  const isViewMode = "EXPIRED";
  /* 단계 관리 */
  const { currentStep, moveStep, setCurrentStep } = useSurveyStep(
    surveyId,
    surveyData?.fields?.length,
    isViewMode,
  );
  const currentField = surveyData?.fields?.[currentStep];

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
    srvyUser,
    state,
    fields,
    srvyOtln,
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
      <div className={surveyStyles.surveyInfo}>
        <div className={`flex ${surveyStyles.surveyViewTitle}`}>
          <h1>{srvyTtl}</h1>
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
          <div>참여율</div>
          <div>
            {participationRate && participationRate !== "0"
              ? `${participationRate}%`
              : "-"}{" "}
            ({participantCnt}/{totalCnt})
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
          <div>{srvyUser}</div>
        </div>
        <div className={`flex ${surveyStyles.surveyView}`}>
          <div>설문 개요</div>
          <div>{srvyOtln}</div>
        </div>
      </div>
      <SurveyDetailLayout
        // title={surveyData?.srvyTtl || "설문 상세"}
        stickyContent={
          <>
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
                    <Link
                      to={`/manager/survey/${surveyType}/update/${surveyId}`}
                    >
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
            <div className={fieldStepStyles.stepList}>
              {surveyData?.fields?.map((field, index) => {
                const isCurrent = currentStep === index;

                return (
                  <button
                    key={field.srvyFldId || index}
                    type="button"
                    className={[
                      fieldStepStyles.stepBtn,
                      fieldStepStyles.completed,
                      isCurrent && fieldStepStyles.current,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={async () => {
                      setCurrentStep(index);
                    }}
                  >
                    {index + 1}. {field.srvyFld}
                  </button>
                );
              })}
            </div>
          </>
        }
      >
        {/* 질문 리스트 */}
        {currentField?.questions?.map((question, index) => (
          <SurveyQuestionLayout
            key={question.srvyQitemId}
            number={index + 1}
            question={question.srvyQitem}
            required={question.requiredYn === "Y"}
          >
            {/* INPUT */}
            {question.qitemTypeName === QUESTION_TYPE.INPUT && (
              <Textarea disabled={isViewMode} />
            )}

            {/* RADIO / SCALE */}
            {(question.qitemTypeName === QUESTION_TYPE.RADIO ||
              question.qitemTypeName === QUESTION_TYPE.SCALE) && (
                <InputGroup
                  type="radio"
                  disabled={isViewMode}
                  name={`question-${question.srvyQitemId}`}
                  options={question.options.map((opt) => ({
                    label: opt.label,
                    value: opt.srvyOptionId,
                  }))}
                />
              )}

            {/* CHECKBOX */}
            {question.qitemTypeName === QUESTION_TYPE.CHECKBOX && (
              <InputGroup
                type="checkbox"
                disabled={isViewMode}
                name={`question-${question.srvyQitemId}`}
                options={question.options.map((opt) => ({
                  label: opt.label,
                  value: opt.srvyOptionId,
                }))}
              />
            )}
          </SurveyQuestionLayout>
        ))}

        {/* 하단 버튼 */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <Button
            text={currentStep === 0 ? "뒤로 가기" : "이전"}
            variant="cancel"
            onClick={() => {
              if (currentStep === 0) {
                goBack();
              } else {
                setCurrentStep((prev) => prev - 1);
              }
            }}
          />

          {
            <Button
              text={
                currentStep === surveyData?.fields?.length - 1 ? "닫기" : "다음"
              }
              // disabled={isSubmitting}
              onClick={async () => {
                if (currentStep === surveyData?.fields?.length - 1) {
                  goBack();
                  return;
                }
                setCurrentStep((prev) => prev + 1);
              }}
            />
          }
        </div>
      </SurveyDetailLayout>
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
