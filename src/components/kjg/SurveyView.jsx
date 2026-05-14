import { Link } from "react-router-dom";
import Button from "../common/button/Button";
import surveyStyles from "./Survey.module.css";
import surveyData from "./surveyData.json";
import SurveyQuestionLayout from "../../layout/memberSurveyLayout/surveyQuestionLayout/SurveyQuestionLayout";
import InputGroup from "../common/inputGroup/InputGroup";
import Modal from "../common/Modal/Modal";
import { useRef, useState } from "react";

const SurveyView = () => {
  const {
    surveyTitle,
    surveyItemCount,
    expectedTime,
    totalTargetCount,
    participantCount,
    participationRate,
    startDate,
    endDate,
    periodDays,
    registDate,
    register,
    updateDate,
    updater,
    state,
    results,
  } = surveyData;

  const modalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [surveyState, setSurveyState] = useState(state);
  const [confirmHandler, setConfirmHandler] = useState();

  const surveyDeleteHandler = () => {
    console.log("설문삭제");

    setModalTitle("설문삭제");
    setModalContents("설문을 삭제하시겠습니까?");
    modalRef.current.showModal();
  };

  const onClickChangeStateHandler = () => {
    console.log("상태 변경");
    let nextState;
    setModalTitle("작성 상태 변경");

    modalRef.current.close();
    setConfirmHandler(() => {
      if (surveyState === "작성중") {
        nextState = "진행중";
      } else if (surveyState === "진행중") {
        nextState = "완료";
      }
      setModalContents(`작성 상태를 ${nextState}(으)로 변경하시겠습니까?`);
      setSurveyState(nextState);
    });
    modalRef.current.showModal();
  };

  return (
    <div className={surveyStyles.container}>
      <div className={`flex ${surveyStyles.surveyViewTitle}`}>
        <div>
          <h1>{surveyTitle}</h1>
        </div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 문항 수</div>
        <div>{surveyItemCount}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>예상 완료 시간</div>
        <div>{expectedTime}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>참여율(참여자 수/전체 대상자 수)</div>
        <div>
          {participationRate ? participationRate : "-"} ({participantCount}/
          {totalTargetCount})
        </div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 기간</div>
        <div>{`${startDate} ~ ${endDate} (${periodDays}일)`}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 등록자</div>
        <div>{register}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 등록일</div>
        <div>{registDate}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 수정자</div>
        <div>{updater}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 수정일</div>
        <div>{updateDate}</div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>설문 신청 기관</div>
        <div></div>
      </div>
      <div className={`flex ${surveyStyles.surveyView}`}>
        <div>등록 설문</div>
        <div>
          {results.map(({ category, questions }) => (
            <>
              <div>{category}</div>
              {questions.map(
                ({
                  question_number,
                  question_text,
                  question_type,
                  options,
                }) => (
                  <SurveyQuestionLayout
                    key={question_number}
                    number={question_number}
                    question={question_text}
                    //   required={question.required}
                  >
                    <InputGroup
                      key={question_number}
                      type={question_type}
                      name={`question-${question_number}`}
                      options={options || []}
                    />
                  </SurveyQuestionLayout>
                ),
              )}
            </>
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
              <Link to={"/survey/regist"}>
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
    </div>
  );
};

export default SurveyView;
