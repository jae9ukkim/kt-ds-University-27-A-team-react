import { useImperativeHandle, useRef, useState } from "react";
import styles from "./Modal.module.css"; // 기존 CSS 스타일 그대로 적용
import Button from "../button/Button";

export const ExcelDownloadModal = ({
  dialogRef,
  title = "엑셀 다운로드 사유 입력",
  onConfirm, // 부모로부터 비동기(Promise) 함수를 받습니다.
  onClose,
}) => {
  const modalRef = useRef();

  // 입력 상태 관리
  const [reasonType, setReasonType] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  // 모달이 닫힐 때 내부 입력 데이터 초기화
  const handleResetAndClose = () => {
    setReasonType("");
    setCustomReason("");
    setIsDownloading(false);
    modalRef.current.close();
  };

  // 기존 컴포넌트와 동일하게 showModal, close 메서드 부모에게 노출
  useImperativeHandle(dialogRef, () => ({
    showModal() {
      modalRef.current.showModal();
    },
    close() {
      handleResetAndClose();
    },
  }));

  const handleConfirm = async () => {
    const finalReason =
      reasonType === "DIRECT" ? customReason.trim() : reasonType;

    // 유효성 검사 (Validation)
    if (!reasonType) {
      alert("다운로드 사유를 선택해 주세요.");
      return;
    }
    if (reasonType === "DIRECT" && finalReason.length < 5) {
      alert("직접 입력 시 최소 5글자 이상 입력해 주세요.");
      return;
    }

    setIsDownloading(true);
    try {
      // 부모가 넘겨준 비동기 엑셀 다운로드 API 호출 실행
      if (onConfirm) {
        await onConfirm(finalReason);
      }
      handleResetAndClose(); // 성공 시 모달 닫기
    } catch (error) {
      alert("다운로드 중 오류가 발생했습니다.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleClose = () => {
    onClose?.();
    handleResetAndClose();
  };

  return (
    <dialog className={styles.modal} ref={modalRef} onClose={handleClose}>
      <div className={styles.modal_header}>
        <h2 className={styles.modal_title}>{title}</h2>
      </div>

      {/* 바디 영역: 기존의 children 대신 사유 입력 UI 배치 */}
      <div className={styles.modal_body}>
        <p
          style={{
            fontSize: "14px",
            color: "#666",
            marginBottom: "16px",
            lineHeight: "1.5",
          }}
        >
          다운로드 목적을 정확히 선택해 주세요.
        </p>

        {/* 사유 선택 Select (스타일은 필요시 추가/조정) */}
        <div style={{ marginBottom: "12px" }}>
          <select
            value={reasonType}
            onChange={(e) => setReasonType(e.target.value)}
            disabled={isDownloading}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">-- 사유를 선택하세요 --</option>
            <option value="정기 업무 보고">정기 업무 보고</option>
            <option value="고객 민원 응대">고객 민원 응대</option>
            <option value="데이터 정정 및 검증">데이터 정정 및 검증</option>
            <option value="DIRECT">직접 입력</option>
          </select>
        </div>

        {/* 직접 입력 선택 시에만 TextArea 표시 */}
        {reasonType === "DIRECT" && (
          <div style={{ marginTop: "8px" }}>
            <textarea
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              disabled={isDownloading}
              placeholder="상세 사유를 5자 이상 입력해 주세요."
              rows={3}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}
      </div>

      <div className={styles.modal_footer}>
        <Button
          text={isDownloading ? "다운로드 중..." : "확인"}
          onClick={handleConfirm}
          variant="primary"
          disabled={isDownloading} // 다운로드 중에는 버튼 비활성화
        />
        <Button
          text="취소"
          onClick={handleClose}
          variant="primary"
          disabled={isDownloading}
        />
      </div>
    </dialog>
  );
};
