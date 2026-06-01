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
import Table from "../common/table/Table";
import {
  getSurveyParticipants,
  surveyListExcelDownload,
} from "../../pages/manager/survey/fetch/surveyFetch";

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

  const surveyListExcelDownloadHandler = async () => {
    await surveyListExcelDownload(surveyType);
  };

  useEffect(() => {
    const loadSurveyList = async () => {
      const fetchResult = await fetchSurveyList(surveyType, curPage - 1);
      if (fetchResult.error) {
        setError(fetchResult.error);
      } else {
        const surveysWithRate = await Promise.all(
          fetchResult.result.surveys.map(async (s) => {
            try {
              const participantData = await getSurveyParticipants(s.srvyId);
              const result = participantData.result;
              return {
                ...s,
                totalCount: result.totalCount,
                participatedCount: result.participatedCount,
                notParticipatedCount: result.notParticipatedCount,
              };
            } catch {
              return {
                ...s,
                totalCount: 0,
                participatedCount: 0,
                notParticipatedCount: 0,
              };
            }
          }),
        );
        // setSurveys(fetchResult.result.surveys);
        setSurveys(surveysWithRate);
        setPagination(fetchResult.pagination);
      }
    };
    loadSurveyList();
  }, [curPage, surveyState, surveyType]);

  const headerColumns = [
    { header: "번호", key: "rownum", width: "100px" },
    { header: "설문명", key: "srvyTtl", width: "280px" },
    { header: "참여율(%)", key: "participationRate" },
    { header: "상태", key: "state", width: "90px" },
    { header: "보고서", key: "reportPreview" },
    { header: "답변보기", key: "answer" },
    { header: "설문 복사", key: "srvyCopy" },
    { header: "등록일", key: "regDt", width: "160px" },
    { header: "등록자", key: "regUser", width: "70px" },
    { header: "수정일", key: "mdfDt", width: "160px" },
    { header: "수정자", key: "mdfUser", width: "70px" },
  ];

  const tableData = surveys?.map(
    ({
      rownum,
      srvyId,
      srvyType,
      srvyTtl,
      totalCount,
      participatedCount,
      state,
      regDt,
      regUser,
      mdfDt,
      mdfUser,
    }) => {
      return {
        rownum,
        srvyTtl: (
          <Link
            to={`/manager/survey/${surveyType}/surveyView/${srvyId}`}
            className={surveyStyles.actionLink}
          >
            {srvyTtl}
          </Link>
        ),
        participationRate: (
          <Link
            to={`/manager/survey/${srvyId}/participants`}
            className={surveyStyles.actionLink}
          >
            {totalCount
              ? `${Math.round((participatedCount / totalCount) * 100)}% (${participatedCount}명/${totalCount}명)`
              : "-"}
          </Link>
        ),
        state: (
          <Link
            className={surveyStyles.actionLink}
            onClick={(e) => onClickChangeStateHandler(srvyId, state, e)}
          >
            {" "}
            {state}
          </Link>
        ),
        reportPreview: (
          <Link
            to={`/manager/survey/${surveyType}/reportPreview`}
            className={surveyStyles.actionLink}
          >
            미리보기
          </Link>
        ),
        answer: (
          <Link
            to={`/manager/survey/${surveyType}/response/${srvyId}`}
            className={surveyStyles.actionLink}
          >
            답변보기
          </Link>
        ),
        srvyCopy: (
          <Link
            className={surveyStyles.actionLink}
            to={"/manager/survey/regist"}
            onClick={(e) => onClickLinkHandler(srvyId, e)}
          >
            복사
          </Link>
        ),
        regDt,
        regUser,
        mdfDt,
        mdfUser,
      };
    },
  );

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

      <Table columns={headerColumns} data={tableData} />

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
