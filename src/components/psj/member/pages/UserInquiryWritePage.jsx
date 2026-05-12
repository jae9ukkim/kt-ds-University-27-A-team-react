import { useState } from "react";
import { MemberLayout } from "../components/layout/MemberLayout";
import Modal from "../../common/Modal";
import "../../common/Modal.css";

export const InquiryWritePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSecret, setIsSecret] = useState(false);

  const handleSecretChange = (e) => {
    if (e.target.checked) {
      setIsModalOpen(true); // 체크 시 모달 오픈
    } else {
      setIsSecret(false);
    }
  };

  const handleConfirm = () => {
    setIsSecret(true); // 확인 누르면 비밀글 설정
    setIsModalOpen(false);
  };

  const handleClose = () => {
    setIsSecret(false); // 취소 누르면 체크 해제
    setIsModalOpen(false);
  };

  return (
    <MemberLayout>
      <section>
        <label>비밀글</label>
        <input
          type="checkbox"
          checked={isSecret}
          onChange={handleSecretChange}
        />
        <input type="text" placeholder="제목을 입력하세요" />
        <textarea placeholder="내용을 입력하세요"></textarea>
        <p> 문의 내용은 수정할 수 없으며 재 문의하기로 문의 완수 있습니다.</p>
        <button>등록하기</button>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title="비밀글 설정"
        onConfirm={handleConfirm}
      >
        <p>안녕하세요 모달을 테스트 하는 중입니다.</p>
      </Modal>
    </MemberLayout>
  );
};
