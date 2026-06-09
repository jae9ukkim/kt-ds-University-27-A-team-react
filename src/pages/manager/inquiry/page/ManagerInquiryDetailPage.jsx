import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Table from "@common/table/Table";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import {
  fetchManagerInquiryDetail,
  fetchReQuestions,
  submitAnswerThunk,
} from "@slices/inquirySlice";
import { downloadFile } from "@api/inquiryfetch";
import styles from "./ManagerInquiryDetailPage.module.css";

const ManagerInquiryDetailPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { managerInquiryDetail, reQuestions, loading, error } = useSelector(
    (state) => state.inquiry,
  );
  const inquiries = managerInquiryDetail;

  const [answerContent, setAnswerContent] = useState("");
  const isSubmittingRef = useRef(false);

  const token = localStorage.getItem("accessToken");
  console.log("inquiries[0]:", inquiries[0]);
  console.log(
    "files:",
    inquiries[0]?.memberInquiryBoardVO?.files,
    inquiries[0]?.files,
  );
  useEffect(() => {
    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }
    dispatch(fetchManagerInquiryDetail(questionBoardId));
    dispatch(fetchReQuestions(questionBoardId));
  }, [dispatch, questionBoardId]);

  const getWaitDay = (regDt) => {
    const today = new Date();
    const writeDate = new Date(regDt);
    return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
  };

  const columns = [
    {
      header: "등록자",
      key: "registrant",
      render: (row) => row.memberVO?.name,
    },
    {
      header: "회사명",
      key: "company",
      render: (row) => row.memberVO?.company,
    },
    {
      header: "등록일",
      key: "registeredAt",
      render: (row) => row.memberInquiryBoardVO?.regDt,
    },
    {
      header: "수정일",
      key: "updatedAt",
      render: (row) => row.memberInquiryBoardVO?.mdfyDt,
    },
    {
      header: "답변 대기일",
      key: "answerDueDay",
      render: (row) => `${getWaitDay(row.memberInquiryBoardVO?.regDt)}일`,
    },
    {
      header: "답변 등록자",
      key: "answerRegistrant",
      render: (row) => row.managerVO?.name,
    },
    {
      header: "답변 등록일",
      key: "answerRegisteredAt",
      render: (row) => row.answerVO?.answerRegistrationDate,
    },
    { header: "답변 횟수", key: "answerCount" },
  ];

  const onAnswerHandler = () => {
    if (isSubmittingRef.current) return;

    if (!answerContent || answerContent.trim() === "") {
      alert("답변을 입력해주세요.");
      return;
    }

    isSubmittingRef.current = true;

    alert("답변완료");
    navigate("/manager/inquiry/listpage");

    dispatch(submitAnswerThunk({ questionBoardId, answerContent })).finally(
      () => {
        isSubmittingRef.current = false;
      },
    );
  };

  if (loading) return <div>로딩중 ...</div>;
  if (error) return <div>{error}</div>;

  const files =
    inquiries[0]?.memberInquiryBoardVO?.files ?? inquiries[0]?.files ?? [];

  return (
    <div className={styles.detailContainer}>
      <h2 className={styles.detailTitle}>
        {inquiries[0]?.memberVO?.name}님의 문의 제목
      </h2>
      <p className={styles.statusText}>
        상태: <strong>{inquiries[0]?.memberInquiryBoardVO?.status}</strong>
      </p>

      <Table columns={columns} data={inquiries} />

      <div className={`${styles.box} ${styles.marginTop20}`}>
        <div className={styles.label}>문의 내용</div>
        <div className={styles.value}>
          {inquiries[0]?.memberInquiryBoardVO?.content}
        </div>

        <div className={styles.label}>첨부파일</div>
        <div className={styles.value}>
          {files.length > 0 ? (
            files.map((file) => (
              <div key={file.fileNum} className={styles.fileItem}>
                <span
                  className={styles.fileLink}
                  onClick={() =>
                    downloadFile(
                      file.filesGroupId,
                      file.fileNum,
                      file.displayName,
                    ).catch(() => alert("파일 다운로드에 실패했습니다."))
                  }
                >
                  {file.displayName}
                </span>
                <span className={styles.fileSize}>
                  ({(file.fileLength / 1024).toFixed(1)} KB)
                </span>
              </div>
            ))
          ) : (
            <span className={styles.noFile}>첨부파일 없음</span>
          )}
        </div>
      </div>

      <div className={`${styles.box} ${styles.answerBox}`}>
        <div className={styles.label}>답변 내용</div>
        <div
          className={`${styles.value} ${
            inquiries[0]?.answerVO?.answerContent
              ? styles.hasContent
              : styles.noContent
          }`}
        >
          {inquiries[0]?.answerVO?.answerContent ?? "아직 답변이 없습니다."}
        </div>
      </div>

      {reQuestions.length > 0 && (
        <div className={styles.reQuestionSection}>
          {reQuestions.map((re) => (
            <div key={re.requestionId}>
              <div className={styles.box}>
                <div className={`${styles.label} ${styles.reInquiryLabel}`}>
                  재문의 내용
                </div>
                <div className={styles.value}>{re.content}</div>
                <div className={styles.regDate}>{re.regDt}</div>
              </div>

              <div className={`${styles.box} ${styles.answerBox}`}>
                <div className={styles.label}>재문의 답변</div>
                <div
                  className={`${styles.value} ${
                    re.answerVO?.answerContent
                      ? styles.hasContent
                      : styles.noContent
                  }`}
                >
                  {re.answerVO?.answerContent ?? "아직 답변이 없습니다."}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.answerFormSection}>
        <Textarea
          placeholder="답변을 등록해주세요!!!!!"
          value={answerContent}
          onChange={(e) => setAnswerContent(e.target.value)}
        />
        <Button text="답변하기" onClick={onAnswerHandler} />
      </div>
    </div>
  );
};

export default ManagerInquiryDetailPage;
