import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  fetchMemberDetail,
  resetMemberPassword,
  selectDeleteMember,
} from "./fetch/fetch";
import Button from "../common/button/Button";
import Modal, { InfoModal } from "../common/Modal/Modal";
import InputGroup from "../common/inputGroup/InputGroup";
import styles from "./css/Detail.module.css";
import surveyMemberColumns from "../../pages/member/data/surveyMemberColumns";
// import MemberSurveyList from "../ihg/page/surveyList/MemberSurveyList";

const MemberDetail = ({ name }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const deleteModalRef = useRef();
  const passwordResetModalRef = useRef();
  const passwordModalRef = useRef();

  const [detail, setDetail] = useState(null);
  const [modalInputComment, setModalInputComment] = useState("");
  const [passwordResetComment, setPasswordResetComment] = useState("");
  const [resetPasswordData, setResetPasswordData] = useState([]);
  const [surveyData, setSurveyData] = useState([]);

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
      const resultList = Array.isArray(result) ? result : result.result || [];

      setResetPasswordData(resultList);

      setPasswordResetComment("");

      passwordResetModalRef.current.close();
      passwordModalRef.current.showModal();
    } catch (err) {
      console.error(err);
      alert("비밀번호 초기화 실패");
    }
  };

  const handleCopyPassword = async (id, password) => {
    try {
      await navigator.clipboard.writeText(password);
      alert(`${id} 비밀번호 복사 완료`);
    } catch (err) {
      console.error(err);
      alert("복사 실패");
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
          <div className={styles.frameItem}>
            <div className={styles.label}>아이디</div>
            <div className={styles.value}>{detail.id || "-"}</div>

            <div className={styles.label}>회사명</div>
            <div className={styles.value}>{detail.company || "-"}</div>

            <div className={styles.label}>이름</div>
            <div className={styles.value}>{detail.name || "-"}</div>
          </div>

          <div className={styles.frameItem}>
            <div className={styles.label}>이메일</div>
            <div className={styles.value}>{detail.email || "-"}</div>

            <div className={styles.label}>이메일 인증 여부</div>
            <div className={styles.value}>{detail.emailAccYn || "-"}</div>

            <div className={styles.label}>가입일</div>
            <div className={styles.value}>{detail.regDt || "-"}</div>
          </div>

          <div className={styles.frameItem}>
            <div className={styles.label}>수정일</div>
            <div className={styles.value}>{detail.modDt || "-"}</div>

            <div className={styles.label}>삭제일</div>
            <div className={styles.value}>{detail.delDt || "-"}</div>

            <div className={styles.label}>삭제 사유</div>
            <div className={styles.value}>{detail.delRsn || "-"}</div>
          </div>

          <div className={styles.frameItem}>
            <div className={styles.label}>로그인 실패 횟수</div>
            <div className={styles.value}>{detail.lgnFailCnt ?? 0}</div>

            <div className={styles.label}>마지막 로그인 실패일</div>
            <div className={styles.value}>{detail.lgnFailDt || "-"}</div>

            <div className={styles.label}>잠금 여부</div>
            <div className={styles.value}>{detail.blockYn || "-"}</div>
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
      <div className={styles.wrapper}>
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

      <InfoModal
        dialogRef={passwordModalRef}
        title="초기화 비밀번호"
        onConfirm={async () => {
          alert("확인 완료");
          await fetchMemberDetail(id);
        }}
      >
        <div className={styles.warningText}>
          ⚠ 확인 버튼을 누르면 다시 비밀번호를 확인할 수 없습니다. 반드시 복사
          후 진행해주세요.
        </div>

        {resetPasswordData?.map((item) => (
          <div className={styles.modalSelectedData} key={item.uuid || item.id}>
            <div className={styles.modalDivWrapper}>
              {item.id} : {item.resetPassword}
            </div>

            <button
              className={styles.copyButton}
              onClick={() => handleCopyPassword(item.id, item.resetPassword)}
            >
              복사
            </button>
          </div>
        ))}
      </InfoModal>
    </>
  );
};
export default MemberDetail;
