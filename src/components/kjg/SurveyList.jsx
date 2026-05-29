import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import surveyStyles from "./Survey.module.css";
import Button from "../common/button/Button";
import Modal from "../common/Modal/Modal";
import MergeTable from "../common/mergeTable/MergeTable";
import { fetchSurveyList, fetchUpdateSurveyState } from "./fetch/surveyFetch";
import Pagination from "../common/pagination/Pagination";
import { useDispatch } from "react-redux";
import { setSurveyId } from "../../store/slices/surveySlice";

const SurveyList = () => {
  // const [surveys, setSurveys] = useState(surveyListData.surveys);
  const [surveys, setSurveys] = useState([]);

  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [surveyState, setSurveyState] = useState();
  const [confirmHandler, setConfirmHandler] = useState();
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({});
  const [data, setData] = useState([]);
  const [curPage, setCurPage] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { surveyType } = useParams();

  const onClickChangeStateHandler = (surveyId, surveyState, e) => {
    e.preventDefault();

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

  const surveyListExcelDownloadHandler = (surveyType) => {
    console.log("엑셀다운로드");
  };

  useEffect(() => {
    const loadSurveyList = async () => {
      const fetchResult = await fetchSurveyList(surveyType, curPage - 1);
      if (fetchResult.error) {
        setError(fetchResult.error);
      } else {
        setSurveys(fetchResult.result.surveys);
        setPagination(fetchResult.pagination);
      }
    };
    loadSurveyList();
  }, [curPage, surveyState]);

  // 데이터 구조 변환
  useEffect(() => {
    const dataTransform = () => {
      if (surveys.length > 0) {
        setData(
          surveys.flatMap(
            ({ rownum, totalCnt, participantCnt, bgngDt, endDt, ...rest }) => [
              { ...rest, rownum, id: `${rownum}-top`, isFirstRow: true },
              {
                id: `${rownum}-bottom`,
                totalCnt,
                participantCnt,
                bgngDt,
                endDt,
                isFirstRow: false,
              },
            ],
          ),
        );
      }
    };
    dataTransform();
  }, [surveys]);

  const rowSpanRender = (key) => (item) => {
    if (!item.isFirstRow) {
      return null;
    }

    return {
      content: item[key] || "",
      rowSpan: 2,
    };
  };

  const columns = [
    {
      header: "수요 설문 번호",
      key: "rownum",
      width: "90px",
      render: rowSpanRender("rownum"),
    },
    {
      header: "수요 설문 명",
      key: "surveyTitle",
      width: "300px",
      render: (item) => {
        if (!item.isFirstRow) return null; // 하단행은 위에서 병합되므로 그리지 않음
        return {
          content: (
            <Link
              to={`/manager/survey/${surveyType}/surveyView/${item.srvyId}`}
              className={surveyStyles.actionLink}
            >
              {item.srvyTtl}
            </Link>
          ),
          rowSpan: 2,
        };
      },
    },
    {
      header: "설문 문항 수",
      key: "surveyItemCount",
      width: "90px",
      render: rowSpanRender("questionCnt"),
    },
    {
      header: "예상 완료 시간",
      key: "expectedTime",
      width: "120px",
      render: rowSpanRender("estmTime"),
    },
    {
      header: "진행 여부",
      key: "surveyState",
      width: "100px",
      render: rowSpanRender("state"),
    },

    // 참여율(첫 줄) / 전체 대상자 수, 참여자 수(둘째 줄)
    {
      header: "참여율(%)",
      key: "participationRate",
      render: (item) =>
        item.isFirstRow
          ? { content: item.participationRate, colSpan: 2 }
          : { content: item.totalCnt }, // 둘째 줄 첫 칸
    },
    {
      header: "참여자 수",
      key: "participantCount",
      render: (item) =>
        item.isFirstRow
          ? null // 첫 줄은 위에서 colSpan
          : {
              content: (
                <Link to={"/manager/survey/participant"}>
                  {" "}
                  {item.participantCnt}
                </Link>
              ),
            }, // 둘째 줄 두 번째 칸
    },

    // 설문 기간(첫 줄) / 시작일, 종료일(둘째 줄)
    {
      header: "설문 기간",
      key: "periodDays",
      render: (item) =>
        item.isFirstRow
          ? { content: item.surveyPeriod, colSpan: 2 }
          : { content: item.bgngDt },
    },
    {
      header: "설문 시작일",
      key: "endDate",
      render: (item) => (item.isFirstRow ? null : { content: item.endDt }),
    },

    {
      header: "상태변경",
      key: "stateChange",
      render: (item) => ({
        content: (
          <Link
            className={surveyStyles.actionLink}
            onClick={(e) =>
              onClickChangeStateHandler(item.srvyId, item.state, e)
            }
          >
            {" "}
            {item.state}
          </Link>
        ),
        rowSpan: 2,
      }),
    },
    {
      header: "설문 복사",
      key: "",
      render: (item) => ({
        content: (
          <Link
            className={surveyStyles.actionLink}
            to={"/manager/survey/regist"}
            onClick={(e) => onClickLinkHandler(item.srvyId, e)}
          >
            복사
          </Link>
        ),
        rowSpan: 2,
      }),
    },
    {
      header: "보고서 미리보기",
      key: "",
      render: () => ({
        content: (
          <Link
            to={`/manager/survey/${surveyType}/reportPreview`}
            className={surveyStyles.actionLink}
          >
            미리보기
          </Link>
        ),
        rowSpan: 2,
      }),
    },
    {
      header: "답변보기",
      key: "",
      render: (item) => ({
        content: (
          <Link
            to={`/manager/survey/${surveyType}/response/${item.srvyId}`}
            className={surveyStyles.actionLink}
          >
            답변보기
          </Link>
        ),
        rowSpan: 2,
      }),
    },

    // 등록/수정 정보 (2단 구조)
    {
      header: "등록일",
      key: "registDate",
      width: "120px",
      render: (item) =>
        item.isFirstRow ? { content: item.regDt, rowSpan: 2 } : null,
    },
    {
      header: "등록자",
      key: "register",
      render: (item) =>
        item.isFirstRow ? { content: item.regUser, rowSpan: 2 } : null,
    },
    {
      header: "수정일",
      key: "updateDate",
      render: (item) =>
        item.isFirstRow ? { content: item.mdfDt, rowSpan: 2 } : null,
    },
    {
      header: "수정자",
      key: "updater",
      render: (item) =>
        item.isFirstRow ? { content: item.mdfUser, rowSpan: 2 } : null,
    },
  ];
  const headerRows = [
    [
      { content: "수요 설문 번호", rowSpan: 2, width: "100px" },
      { content: "수요 설문 명", rowSpan: 2, width: "280px" },
      { content: "설문 문항 수", rowSpan: 2 },
      { content: "예상 완료 시간", rowSpan: 2 },
      { content: "진행 여부", rowSpan: 2 },
      { content: "참여율(%)", colSpan: 2 },
      { content: "설문 기간", colSpan: 2 },
      { content: "상태변경", rowSpan: 2, width: "90px" },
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
      { content: "등록일", width: "160px" },
      { content: "등록자", width: "70px" },
      { content: "수정일", width: "160px" },
      { content: "수정자", width: "70px" },
    ],
  ];

  const onPageChangeHandler = (pageNo) => {
    setCurPage(pageNo);
  };

  const onClickLinkHandler = (surveyId, e) => {
    e.preventDefault();
    dispatch(setSurveyId(surveyId));
    navigate("/manager/survey/regist");
  };

  return (
    <div className={surveyStyles.wideWrapper}>
      <div className={`flex ${surveyStyles.surveyButtons}`}>
        <div>
          <Link to={"/manager/survey/regist"}>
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

      <MergeTable
        columns={columns}
        data={data}
        headerRows={headerRows}
        emptyText="등록된 설문이 없습니다."
      ></MergeTable>

      <Pagination
        totalItems={pagination?.pageCount * pagination.pageCountInGroup}
        itemPerPage={pagination.pageCountInGroup}
        currentPage={pagination.pageNo + 1}
        onPageChange={onPageChangeHandler}
      />

      <Modal dialogRef={modalRef} title={modalTitle} onConfirm={confirmHandler}>
        <div>{modalContents}</div>
      </Modal>
    </div>
  );
};

export default SurveyList;
