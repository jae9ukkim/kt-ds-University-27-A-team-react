import { useState } from "react";

import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import { Modal } from "../../../common/Modal/Modal";

export const UserInquiryWritePage = () => {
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

  const onSubmitHandler = () => {
    console.log("제출");
  };

  return (
    <>
      <section>
        <InputGroup label="제목" type="text" placeholder="제목을 입력하세요" />
        <textarea placeholder="내용을 입력하세요"></textarea>
        <p> 문의 내용은 수정할 수 없으며 재 문의하기로 문의 완수 있습니다.</p>
        <InputGroup
          label="공개 여부"
          type="checkbox"
          name="secretOption"
          value={isSecret ? "Y" : ""}
          onChange={handleSecretChange}
          options={[{ label: "", value: "Y" }]}
        />

        <Button text="등록하기" onClick={onSubmitHandler} variant="primary" />
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title="비밀글 설정"
        onConfirm={handleConfirm}
      >
        <p>비밀글로 설저</p>
      </Modal>
    </>
  );
};
