import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  fetchMemberDetail,
  resetMemberPassword,
  selectDeleteMember,
} from "@api/managerFetch.js";
import Button from "@common/button/Button";
import InputGroup from "@common/inputGroup/InputGroup";
import styles from "../detail/Detail.module.css";
import surveyMemberColumns from "../../member/data/surveyMemberColumns";
import MemberSurveyList from "../../member/surveyList/MemberSurveyList.jsx";
import Modal from "@common/Modal/Modal.jsx";
import Table from "@common/table/Table";
const memberPasswordHistoryColumns = [
  { header: "번호", key: "rowNo", width: "50px" },
  { header: "변경일", key: "pwdModDt", width: "200px" },
  { header: "변경사유", key: "pwdModRsn", width: "200px" },
];

const memberChangeHistoryColumns = [
  { header: "번호", key: "rowNo", width: "50px" },
  { header: "변경 전 이름", key: "chgName", width: "160px" },
  { header: "변경 전 이메일", key: "chgEmail", width: "220px" },
  { header: "변경 전 회사명", key: "chgCompany", width: "180px" },
  { header: "변경일", key: "chgModDt", width: "200px" },
];
const MemberDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const deleteModalRef = useRef();
  const passwordResetModalRef = useRef();

  const [detail, setDetail] = useState(null);
  const [modalInputComment, setModalInputComment] = useState("");
  const [passwordResetComment, setPasswordResetComment] = useState("");
  const [surveyData, setSurveyData] = useState([]);
  const [passwordHistoryData, setPasswordHistoryData] = useState([]);
  const [memberChangeHistoryData, setMemberChangeHistoryData] = useState([]);
  useEffect(() => {
    const loadDetail = async () => {
      const result = await fetchMemberDetail(id);

      if (result.error) {
        alert(result.error);
        return;
      }

      setDetail(result.data);

      const list = result?.surveyList ?? [];

      const processed = list.map((item, index) => ({
        ...item,
        rowNo: index + 1,
      }));

      setSurveyData(processed);

      const passwordHistoryList = result?.passwordHistoryList ?? [];

      setPasswordHistoryData(
        passwordHistoryList.map((item, index) => ({
          ...item,
          rowNo: index + 1,
        })),
      );

      const memberChangeHistoryList = result?.memberChangeHistoryList ?? [];

      setMemberChangeHistoryData(
        memberChangeHistoryList.map((item, index) => ({
          ...item,
          rowNo: index + 1,
        })),
      );
    };

    loadDetail();
  }, [id]);

  const handlePasswordReset = () => {
    passwordResetModalRef.current.showModal();
  };

  const submitPasswordReset = async () => {
    if (!passwordResetComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      const result = await resetMemberPassword([id], passwordResetComment);

      console.log("회원 비밀번호 초기화 이메일 발송 결과:", result);

      alert("임시 비밀번호 이메일을 발송했습니다.");

      setPasswordResetComment("");

      passwordResetModalRef.current.close();

      const detailResult = await fetchMemberDetail(id);

      if (detailResult.error) {
        alert(detailResult.error);
        return;
      }

      setDetail(detailResult.data);

      const passwordHistoryList = detailResult?.passwordHistoryList ?? [];

      setPasswordHistoryData(
        passwordHistoryList.map((item, index) => ({
          ...item,
          rowNo: index + 1,
        })),
      );
    } catch (err) {
      console.error(err);
      alert("비밀번호 초기화 실패");
    }
  };

  const handleDelete = () => {
    deleteModalRef.current.showModal();
  };

  const submitDelete = async () => {
    if (!modalInputComment.trim()) {
      alert("삭제 사유를 입력해주세요.");
      return;
    }

    try {
      await selectDeleteMember([id], modalInputComment);

      alert("삭제 처리되었습니다.");

      setModalInputComment("");
      deleteModalRef.current.close();

      navigate("/userList");
    } catch (err) {
      console.error(err);
      alert("삭제 처리 실패");
    }
  };

  if (!detail) {
    return <h1>데이터 없음</h1>;
  }

  const isDeleted = detail.delYn === "Y";

  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>사용자 상세</h1>

        {isDeleted && (
          <div className={styles.disabledMessage}>탈퇴 처리된 회원입니다.</div>
        )}

        <div
          className={`${styles.bframe} ${
            isDeleted ? styles.disabledFrame : ""
          }`}
        >
          <div className={styles.detailPanel}>
            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>아이디</div>
              <div className={styles.detailValue}>{detail.id || "-"}</div>

              <div className={styles.detailLabel}>이름</div>
              <div className={styles.detailValue}>{detail.name || "-"}</div>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>회사명</div>
              <div className={styles.detailValue}>{detail.company || "-"}</div>

              <div className={styles.detailLabel}>이메일</div>
              <div className={styles.detailValue}>{detail.email || "-"}</div>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>이메일 인증 여부</div>
              <div className={styles.detailValue}>
                {detail.emailAccYn || "-"}
              </div>

              <div className={styles.detailLabel}>가입일</div>
              <div className={styles.detailValue}>{detail.regDt || "-"}</div>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>수정일</div>
              <div className={styles.detailValue}>{detail.modDt || "-"}</div>

              <div className={styles.detailLabel}>삭제일</div>
              <div className={styles.detailValue}>{detail.delDt || "-"}</div>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>삭제 사유</div>
              <div className={styles.detailValue}>{detail.delRsn || "-"}</div>

              <div className={styles.detailLabel}>잠금 여부</div>
              <div className={styles.detailValue}>{detail.blockYn || "-"}</div>
            </div>

            <div className={styles.detailRow}>
              <div className={styles.detailLabel}>로그인 실패 횟수</div>
              <div className={styles.detailValue}>{detail.lgnFailCnt ?? 0}</div>

              <div className={styles.detailLabel}>마지막 로그인 실패일</div>
              <div className={styles.detailValue}>
                {detail.lgnFailDt || "-"}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <Button
            variant="primary"
            text="비밀번호 초기화"
            disabled={isDeleted}
            onClick={handlePasswordReset}
          />

          <Button
            variant="danger"
            text="계정 삭제"
            disabled={isDeleted}
            onClick={handleDelete}
          />
        </div>
      </div>
      <div className={styles.managerHistory}>
        <h2>비밀번호 변경 이력</h2>
        <Table
          columns={memberPasswordHistoryColumns}
          data={passwordHistoryData}
        />
      </div>

      <div className={styles.managerHistory}>
        <h2>회원 정보 변경 이력</h2>
        <Table
          columns={memberChangeHistoryColumns}
          data={memberChangeHistoryData}
        />
      </div>
      <div className={styles.memberSurveyWrapper}>
        <MemberSurveyList
          title="회원 설문 목록"
          description="해당 회원이 응답한 설문 리스트"
          data={surveyData}
          columns={surveyMemberColumns}
        />
      </div>

      <Modal
        dialogRef={deleteModalRef}
        title="회원 삭제"
        onConfirm={submitDelete}
      >
        선택한 회원을 탈퇴 처리하시겠습니까?
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>{detail.id || id}</div>
        </div>
        <InputGroup
          value={modalInputComment}
          onChange={(e) => setModalInputComment(e.target.value)}
          label="탈퇴 사유"
          type="text"
          placeholder="탈퇴 사유를 입력해주세요"
        />
      </Modal>

      <Modal
        dialogRef={passwordResetModalRef}
        title="비밀번호 초기화"
        onConfirm={submitPasswordReset}
      >
        선택한 계정의 비밀번호를 초기화하시겠습니까?
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>{detail.id || id}</div>
        </div>
        <InputGroup
          value={passwordResetComment}
          onChange={(e) => setPasswordResetComment(e.target.value)}
          label="변경사유"
          type="text"
          placeholder="사유를 입력해주세요"
        />
      </Modal>
    </>
  );
};
export default MemberDetail;
