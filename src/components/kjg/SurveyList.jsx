import { Link } from "react-router-dom";
import surveyListData from "./surveys.json";
import { useState } from "react";
import surveyStyles from "./Survey.module.css";
import Button from "../common/button/Button";
import tableStyles from "../common/table/Table.module.css";
import Modal from "../common/Modal/Modal";

const SurveyList = ({ surveyType }) => {
  const [surveys, setSurveys] = useState(surveyListData.surveys);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const surveyListExcelDownloadHandler = (surveyType) => {
    console.log("엑셀다운로드");
  };

  const changeStateHandler = () => {
    setIsModalOpen(true);
    console.log("상태변경");
  };

  return (
    <div className={tableStyles.tableWrapper}>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th rowSpan={2}>수요 설문 번호</th>
            <th rowSpan={2}>수요 설문 명</th>
            <th rowSpan={2}>설문 문항 수</th>
            <th rowSpan={2}>예상 완료 시간</th>
            <th rowSpan={2}>진행 여부</th>
            <th colSpan={2}>참여율(%)</th>
            <th colSpan={2}>설문 기간</th>
            <th rowSpan={2}>상태 변경</th>
            <th rowSpan={2}>설문 복사</th>
            <th rowSpan={2}>보고서 미리보기</th>
            <th rowSpan={2}>답변보기</th>
            <th colSpan={2}>등록</th>
            <th colSpan={2}>수정</th>
          </tr>
          <tr>
            <th>전체 대상자 수</th>
            <th>참여자 수</th>
            <th>설문 시작일</th>
            <th>설문 종료일</th>
            <th>등록일</th>
            <th>등록자</th>
            <th>수정일</th>
            <th>수정자</th>
          </tr>
        </thead>
        <tbody>
          {surveys?.map(
            ({
              rownum,
              surveyTitle,
              surveyItemCount,
              expectedTime,
              surveyState,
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
            }) => {
              return (
                <>
                  <tr>
                    <td rowSpan={2}>{rownum}</td>
                    <td rowSpan={2}>
                      <Link to={`/admin/survey/${surveyType}/surveyView`}>
                        {surveyTitle}
                      </Link>
                    </td>
                    <td rowSpan={2}>{surveyItemCount}</td>
                    <td rowSpan={2}>{expectedTime}</td>
                    <td rowSpan={2}>{surveyState}</td>
                    <td colSpan={2}>{participationRate}</td>
                    <td colSpan={2}>{periodDays}</td>
                    <td rowSpan={2} onClick={changeStateHandler}>
                      {surveyState}
                    </td>
                    <td rowSpan={2}>설문 복사</td>
                    <td rowSpan={2}>
                      <Link to={`/admin/survey/${surveyType}/reportpreview`}>
                        미리보기
                      </Link>
                    </td>
                    <td rowSpan={2}>
                      <Link to={`/admin/survey/${surveyType}/response`}>
                        답변보기
                      </Link>
                    </td>
                    <td rowSpan={2}>{registDate}</td>
                    <td rowSpan={2}>{register}</td>
                    <td rowSpan={2}>{updateDate}</td>
                    <td rowSpan={2}>{updater}</td>
                  </tr>
                  <tr>
                    <td>{totalTargetCount}</td>
                    <td>{participantCount}</td>
                    <td>{startDate}</td>
                    <td>{endDate}</td>
                  </tr>
                </>
              );
            },
          ) ?? (
            <tr>
              <td colSpan={17}>등록된 설문이 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className={`flex ${surveyStyles.surveyButtons}`}>
        <div>
          <Link>
            <Button text={"새 설문 등록"}></Button>
          </Link>
        </div>
        <div>
          <Button
            text={"목록 엑셀 다운로드"}
            variant="success"
            onClick={surveyListExcelDownloadHandler}
          />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title="상태변경"
        onConfirm={handleConfirm}
      >
        <p>
          작성 중 상태를 진행 중 상태로 변경 시 더 이상 설문 내용을
          수정/삭제/추가 할 수 없습니다. 계속 진행하시겠습니까?
        </p>
      </Modal>
    </div>
  );
};

export default SurveyList;
