import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import surveyStyles from "../Survey.module.css";
import Button from "@common/button/Button";
import Modal from "@common/Modal/Modal";
import {
  surveyListExcelDownload,
  fetchSurveyList,
  fetchUpdateSurveyState,
} from "@api/surveyManagerFetch";
import Pagination from "@common/pagination/Pagination";
import { useDispatch } from "react-redux";
import { resetSurveyState, setSurveyId } from "@slices/surveySlice";
import Table from "@common/table/Table";
import { ExcelDownloadModal } from "@common/Modal/ExcelDownModal";
import InputGroup from "@common/inputGroup/InputGroup";
import Select from "@common/Select/Select";
import { surveyStateOptions } from "./surveyListOptions";

const SurveyList = () => {
  const [surveys, setSurveys] = useState([]);

  const modalRef = useRef();
  const infoModalRef = useRef();
  const [modalTitle, setModalTitle] = useState();
  const [modalContents, setModalContents] = useState();
  const [confirmHandler, setConfirmHandler] = useState();
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { surveyType } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const excelModalRef = useRef();

  const queryPage = Number(searchParams.get("page")) || 1;
  const queryState = searchParams.get("state") || "";
  const querySearch = searchParams.get("search") || "";
  const [surveyState, setSurveyState] = useState(queryState);
  const [searchText, setSearchText] = useState(querySearch);

  const onClickChangeStateHandler = (surveyId, surveyState, e) => {
    e.preventDefault();

    let nextState;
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
      const fetchResult = await fetchUpdateSurveyState(
        surveyType,
        surveyId,
        nextState,
      );

      if (fetchResult.result) {
        await loadSurveyList();
      } else if (!fetchResult.result) {
        setModalContents("변경에 실패했습니다");
        setConfirmHandler(() => () => {
          infoModalRef.current.close();
        });
        infoModalRef.current.showModal();
      }
    });
    modalRef.current.showModal();
  };

  const surveyListExcelDownloadHandler = async (reason) => {
    await surveyListExcelDownload(surveyType, reason);
  };

  const loadSurveyList = useCallback(async () => {
    const fetchResult = await fetchSurveyList(
      surveyType,
      queryPage - 1,
      queryState,
      querySearch,
    );
    if (fetchResult.error) {
      setError(fetchResult.error);
    } else {
      setSurveys(fetchResult.result.surveys);
      setPagination(fetchResult.pagination);
    }
  }, [surveyType, queryPage, queryState, querySearch]);

  useEffect(() => {
    loadSurveyList();
  }, [loadSurveyList]);

  const headerColumns = [
    { header: "번호", key: "rownum", width: "90px" },
    { header: "설문명", key: "srvyTtl" },
    { header: "참여율(%)", key: "participationRate" },
    { header: "상태", key: "state", width: "90px" },
    { header: "보고서", key: "reportPreview", width: "90px" },
    { header: "답변보기", key: "answer", width: "90px" },
    { header: "설문 복사", key: "srvyCopy", width: "90px" },
    { header: "등록일", key: "regDt", width: "200px" },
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
      participationRate,
      totalCnt,
      participantCnt,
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
            state={{ surveyTitle: srvyTtl }}
            className={surveyStyles.actionLink}
          >
            {participationRate}% ({participantCnt}명/{totalCnt}명)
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
            to={`/manager/survey/${surveyType}/reportPreview/${srvyId}`}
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
            to={`/manager/survey/${surveyType}/regist`}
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
    setSearchParams({
      page: String(pageNo),
      state: searchParams.get("state") || "",
      search: searchParams.get("search") || "",
    });
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();

    setSearchParams({
      page: "1", // 검색 시 1페이지로 리셋
      state: surveyState || "",
      search: searchText || "",
    });
  };

  const onClickLinkHandler = (surveyId, e) => {
    e.preventDefault();
    dispatch(setSurveyId(surveyId));
    navigate(`/manager/survey/${surveyType}/regist`);
  };

  return (
    <div className={surveyStyles.wideWrapper}>
      <div className={surveyStyles.surveyButtons}>
        <div className={surveyStyles.surveySearch}>
          <div className={surveyStyles.searchSelect}>
            <Select
              options={surveyStateOptions}
              variant="primary"
              value={surveyState}
              onChange={(e) => setSurveyState(e.target.value)}
            />
          </div>
          <div className={surveyStyles.searchInput}>
            <InputGroup
              type="text"
              placeholder="설문명 또는 등록자 입력"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <div>
            <Button text="검색" onClick={handleSearchSubmit} />
          </div>
        </div>
        <div className={surveyStyles.surveyadd}>
          <Link
            to={`/manager/survey/${surveyType}/regist`}
            onClick={() => dispatch(resetSurveyState())}
          >
            <Button text={"새 설문 등록"}></Button>
          </Link>

          <Button
            text={"목록 엑셀 다운로드"}
            variant="success"
            onClick={() => excelModalRef.current.showModal()}
          />
        </div>
      </div>

      <Table columns={headerColumns} data={tableData} />

      <div className={surveyStyles.surveyPagination}>
        <Pagination
          totalItems={pagination?.pageCount * pagination.pageCountInGroup}
          itemPerPage={pagination.pageCountInGroup}
          currentPage={queryPage}
          onPageChange={onPageChangeHandler}
        />
      </div>

      <Modal dialogRef={modalRef} title={modalTitle} onConfirm={confirmHandler}>
        <div>{modalContents}</div>
      </Modal>

      <ExcelDownloadModal
        dialogRef={excelModalRef}
        onConfirm={surveyListExcelDownloadHandler}
      />
    </div>
  );
};

export default SurveyList;
