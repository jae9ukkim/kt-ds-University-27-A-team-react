import styles from "../detail/Detail.module.css";
import Button from "@common/button/Button";
import Table from "@common/table/Table";
import {
  fetchManagerDetail,
  resetManagerPassword,
  stateChangeManagers,
  updateManagerInfo,
} from "@api/managerFetch.js";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import InputGroup from "@common/inputGroup/InputGroup";
import Modal, { InfoModal } from "@common/Modal/Modal";

const tableHeadersManager = [
  { header: "번호", key: "pchId", width: "50px" },
  { header: "변경일", key: "pwdModDt", width: "200px" },
  { header: "변경사유", key: "pwdModRsn", width: "200px" },
];

const tableHeadersUser = [
  { header: "번호", key: "pchId", width: "50px" },
  { header: "변경일", key: "pwdModDt", width: "200px" },
  { header: "변경사유", key: "pwdModRsn", width: "200px" },
];

const Detail = ({ name }) => {
  const navigate = useNavigate();
  const dialogRef = useRef();
  const dialogRef2 = useRef();

  const [modalInputComment, setModalInputComment] = useState("");
  const { id } = useParams(); // URL에서 id 추출
  const [detail, setDetail] = useState(null);
  const [managerId, setManagerId] = useState("");
  const [managerEmail, setManagerEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [passwordResetComment, setPasswordResetComment] = useState("");
  const [resetPasswordData, setResetPasswordData] = useState([]);
  const passwordModalRef = useRef();
  const passwordResetModalRef = useRef();
  const submitPasswordReset = async () => {
    if (!passwordResetComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      const result = await resetManagerPassword([id], passwordResetComment);

      setResetPasswordData(result);
      passwordResetModalRef.current.close();
      passwordModalRef.current.showModal();

      setPasswordResetComment("");
    } catch (err) {
      console.error(err);
      alert("비밀번호 초기화 실패");
    }
  };
  const handleCopyPassword = async (id, password) => {
    await navigator.clipboard.writeText(password);
    alert(`${password} 복사 완료`);
  };
  const handlePasswordReset = () => {
    passwordResetModalRef.current.showModal();
  };
  const handleStateChange = () => {
    dialogRef.current.showModal();
  };
  const handleModalChange = () => {
    dialogRef2.current.showModal();
  };
  const modalManagerInfoChange = async () => {
    try {
      await updateManagerInfo(id, managerId, managerEmail, userName);

      alert("정보 수정 완료");

      navigate("/managerList");
    } catch (err) {
      console.error(err);
      alert("정보 수정 실패");
    }
  };
  useEffect(() => {
    const loadDetail = async () => {
      const result = await fetchManagerDetail(id);
      console.log(result.data);
      setDetail(result.data);
      setManagerId(result.data.id);
      setManagerEmail(result.data.managerEmail);
      setUserName(result.data.name);
    };

    loadDetail();
  }, [id]);
  const modalStateChange = async () => {
    if (!modalInputComment.trim()) {
      alert("변경 사유를 입력해주세요.");
      return;
    }

    try {
      await stateChangeManagers([id], modalInputComment);

      alert("상태 변경 완료");

      // 상세 재조회
      const result = await fetchManagerDetail(id);

      setDetail(result.data);
      setManagerId(result.data.id);
      setManagerEmail(result.data.managerEmail);
      setUserName(result.data.name);

      // 입력 초기화
      setModalInputComment("");

      // 모달 닫기
      dialogRef.current.close();
    } catch (err) {
      console.error(err);
      alert("상태 변경 실패");
    }
  };
  if (!detail) {
    return <h1>데이터 없음</h1>;
  }

  const isDisabled = detail.state !== "Y";
  return (
    <>
      <div className={styles.wrapper}>
        <h1 className={styles.alignCenter}>
          {name === "userDetail" ? "사용자 상세" : "매니저 상세"}
        </h1>
        {isDisabled && (
          <div className={styles.disabledMessage}>비활성화된 계정입니다.</div>
        )}
        <div
          className={`${styles.bframe} ${
            isDisabled ? styles.disabledFrame : ""
          }`}
        >
          {name === "userDetail" ? (
            <>
              <div className={styles.frameItem}>
                <div className={styles.label}>아이디</div>
                <div className={styles.value}>{detail.id}</div>
                <div className={styles.label}>회사명</div>
                <div className={styles.value}>
                  {detail.companyName || "없음"}
                </div>
                <div className={styles.label}>회사 생성일</div>
                <div className={styles.value}>
                  {detail.companyCrtDt || "없음"}
                </div>
              </div>
              <div className={styles.frameItem}>
                <div className={styles.label}>사용자 이름</div>
                <div className={styles.value}>{detail.userName || "없음"}</div>
                <div className={styles.label}>이메일</div>
                <div className={styles.value}>{detail.managerEmail}</div>
                <div className={styles.label}>생성일</div>
                <div className={styles.value}>{detail.crtDt}</div>
              </div>
              <div className={styles.frameItem}>
                <div className={styles.label}>마지막 수정일</div>
                <div className={styles.value}>{detail.modDt || "없음"}</div>
                <div className={styles.label}>삭제일</div>
                <div className={styles.value}>
                  {detail.deleteDate || "없음"}
                </div>
                <div className={styles.label}>삭제 사유</div>
                <div className={styles.value}>
                  {detail.deleteComment || "없음"}
                </div>
              </div>
            </>
          ) : (
            <div className={styles.detailPanel}>
              <div className={styles.detailRow}>
                <div className={styles.detailLabel}>아이디</div>
                <div className={styles.detailValue}>
                  {isDisabled ? (
                    managerId
                  ) : (
                    <InputGroup
                      value={managerId}
                      onChange={(e) => setManagerId(e.target.value)}
                    />
                  )}
                </div>

                <div className={styles.detailLabel}>이메일</div>
                <div className={styles.detailValue}>
                  {isDisabled ? (
                    managerEmail
                  ) : (
                    <InputGroup
                      value={managerEmail}
                      onChange={(e) => setManagerEmail(e.target.value)}
                    />
                  )}
                </div>
              </div>

              <div className={styles.detailRow}>
                <div className={styles.detailLabel}>이름</div>
                <div className={styles.detailValue}>
                  {isDisabled ? (
                    userName
                  ) : (
                    <InputGroup
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  )}
                </div>

                <div className={styles.detailLabel}>생성일</div>
                <div className={styles.detailValue}>{detail.crtDt || "-"}</div>
              </div>

              <div className={styles.detailRow}>
                <div className={styles.detailLabel}>상태 코멘트</div>
                <div className={styles.detailValue}>
                  {detail.stateComment || "-"}
                </div>

                <div className={styles.detailLabel}>마지막 수정일</div>
                <div className={styles.detailValue}>{detail.modDt || "-"}</div>
              </div>

              <div className={styles.detailRow}>
                <div className={styles.detailLabel}>상태변경일</div>
                <div className={styles.detailValue}>
                  {detail.modStateDt || "-"}
                </div>

                <div className={styles.detailLabel}>상태</div>
                <div className={styles.detailValue}>
                  {detail.state === "Y" ? "활성" : "비활성"}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* managerDetail일 때 비밀번호 변경 이력 */}
        {name === "managerDetail" && (
          <div className={styles.managerHistory}>
            <Table
              columns={tableHeadersManager}
              data={(detail.historyVo || []).map((item, index) => ({
                ...item,
                pchId: index + 1,
              }))}
            />
          </div>
        )}

        <div className={styles.buttonGroup}>
          {name === "managerDetail" ? (
            <>
              <Button
                variant="primary"
                text="초기화"
                disabled={isDisabled}
                onClick={handlePasswordReset}
              />
              <Button
                variant={isDisabled ? "success" : "danger"}
                text={isDisabled ? "활성화" : "비활성화"}
                onClick={handleStateChange}
              />
              {!isDisabled && (
                <Button
                  variant="success"
                  text="저장"
                  onClick={handleModalChange}
                />
              )}
            </>
          ) : (
            <>
              <Button variant="primary" text="초기화" />
              <Button variant="danger" text="삭제" />
            </>
          )}
        </div>
      </div>

      {/* userDetail일 때 설문 이력 */}
      {name === "userDetail" && (
        <div className={styles.wrapper}>
          <h1 className={styles.alignCenter}>{detail.userName} 설문이력</h1>
          <Table columns={tableHeadersUser} data={detail.surveyList || []} />
        </div>
      )}
      <Modal
        dialogRef={dialogRef}
        title="계정상태변경"
        onConfirm={modalStateChange}
        onClose={() => console.log("닫힘")}
      >
        {isDisabled
          ? " 선택한 계정을 활성화하시겠습니까?"
          : " 선택한 계정을 비활성화하시겠습니까?"}
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>{id}</div>
        </div>
        <InputGroup
          onChange={(e) => setModalInputComment(e.target.value)}
          label="변경사유"
          type="text"
          placeholder="사유를 입력해주세요"
        />
      </Modal>
      <Modal
        dialogRef={dialogRef2}
        title="계정 정보를 변경하시겠습니까?"
        onConfirm={modalManagerInfoChange}
        onClose={() => console.log("닫힘")}
      >
        변경한 정보를 저장하시겠습니까?
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>아이디 : {managerId}</div>

          <div className={styles.modalSelectedData}>
            이메일 : {managerEmail}
          </div>
          <div className={styles.modalSelectedData}>이름 : {userName}</div>
        </div>
      </Modal>
      <Modal
        dialogRef={passwordResetModalRef}
        title="비밀번호 초기화"
        onConfirm={submitPasswordReset}
      >
        선택한 계정의 비밀번호를 초기화하시겠습니까?
        <div className={styles.modalDivWrapper}>
          <div className={styles.modalSelectedData}>{id}</div>
        </div>
        <InputGroup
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
        }}
      >
        <div className={styles.warningText}>
          ⚠ 확인 버튼을 누르면 다시 비밀번호를 확인할 수 없습니다. 반드시 복사
          후 진행해주세요.
        </div>
        {resetPasswordData?.map((item) => (
          <div className={styles.modalSelectedData} key={item.id}>
            <div className={styles.modalDivWrapper}>{item.resetPassword}</div>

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

export default Detail;
