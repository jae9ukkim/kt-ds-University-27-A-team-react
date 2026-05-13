import { Link } from "react-router-dom";
import surveyListData from "./surveys.json";
import { useState } from "react";
import surveyStyles from "./Survey.module.css";
import Button from "../common/button/Button";
import tableStyles from "../common/table/Table.module.css";
import Modal from "../common/Modal/Modal";
import MergeTable from "../common/mergeTable/MergeTable";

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

  const data = surveyListData.surveys.flatMap(
    (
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
    ) => {
      const firstRow = {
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
      };

      const secondRow = {
        totalTargetCount,
        participantCount,
        startDate,
        endDate,
        registDate,
        register,
        updateDate,
        updater,
      };

      return [firstRow, secondRow];
    },
  );

  console.log(data);
  const columns = [
    { header: "수요 설문 번호", key: "rownum" },
    { header: "수요 설문 명", key: "surveyTitle" },
    { header: "설문 문항 수", key: "surveyItemCount" },
    { header: "예상 완료 시간", key: "expectedTime" },
    { header: "진행 여부", key: "surveyState" },
    {
      key: "participationRate",
      render: (item) => ({
        colSpan: 2,
        content: (
          <div className="multi-data-cell">
            <div className="top-val">{item.participationRate || "0%"}</div>
            <div className="bottom-val">
              {item.totalTargetCount.toLocaleString()}{" "}
              {item.participantCount.toLocaleString()}
            </div>
          </div>
        ),
      }),
    },
    // { header: "전체 대상자 수", key: "totalTargetCount" },
    // { header: "참여자 수", key: "participantCount" },
    {
      header: "설문 기간",
      key: "periodDays",
      render: (item) => ({
        colSpan: 2,
        content: (
          <div className="multi-data-cell">
            <div className="top-val">{item.periodDays || "0"}</div>
            <div className="bottom-val">
              {item.startDate} {item.endDate}
            </div>
          </div>
        ),
      }),
    },

    { header: "설문 시작일", key: "startDate" },
    { header: "설문 종료일", key: "endDate" },
    { header: "상태변경", key: "" },
    { header: "설문 복사", key: "" },
    { header: "보고서 미리보기", key: "" },
    { header: "답변보기", key: "", colSpan: 2 },
    // { header: "등록", key: "", rowSpan: 2 },
    // { header: "수정", key: "", rowSpan: 2 },
    { header: "등록일", key: "registDate" },
    { header: "등록자", key: "register" },
    { header: "수정일", key: "updateDate" },
    { header: "수정자", key: "updater" },
  ];
  const headerRows = [
    [
      { content: "수요 설문 번호", rowSpan: 2 },
      { content: "수요 설문 명", rowSpan: 2 },
      { content: "설문 문항 수", rowSpan: 2 },
      { content: "예상 완료 시간", rowSpan: 2 },
      { content: "진행 여부", rowSpan: 2 },
      { content: "참여율(%)", colSpan: 2 },
      { content: "설문 기간", colSpan: 2 },
      { content: "상태변경", rowSpan: 2 },
      { content: "설문 복사", rowSpan: 2 },
      { content: "보고서 미리보기", rowSpan: 2 },
      { content: "답변보기", rowSpan: 2 },
      { content: "등록", colSpan: 2 },
      { content: "수정", colSpan: 2 },
    ],
    [
      { content: "전체 대상자 수" },
      { content: "참여자 수" },
      { content: "설문 시작일" },
      { content: "설문 종료일" },
      { content: "등록일" },
      { content: "등록자" },
      { content: "수정일" },
      { content: "수정자" },
    ],
  ];
  console.log(data);
  return (
    <div>
      <MergeTable
        columns={columns}
        data={data}
        headerRows={headerRows}
        emptyText="등록된 설문이 없습니다."
      ></MergeTable>
      {/* <table className={tableStyles.table}>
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
      </table> */}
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
