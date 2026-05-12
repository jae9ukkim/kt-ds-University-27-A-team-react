import { useEffect } from "react";

export default function Modal({ isOpen, onClose, title, children, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      {" "}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {" "}
        <div className="modal_header">
          <h2 className="modal_title">{title}</h2>
        </div>
        {/* tag로 사용해서 내용 넣기 ex 
        <p>안녕하세요 모달을 테스트 하는 중입니다.</p>*/}
        <div className="modal_body">{children}</div>
        <div className="modal_footer">
          <button className="submit" onClick={onConfirm}>
            확인
          </button>
          <button className="cancel" onClick={onClose}>
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
