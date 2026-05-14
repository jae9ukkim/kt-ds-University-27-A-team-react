import { useRef, useState } from "react";
import Modal from "../../../common/Modal/Modal";
import Select from "../../../common/Select/Select";
import InputGroup from "../../../common/inputGroup/InputGroup";
import Textarea from "../../../common/textarea/Textarea";
import Button from "../../../common/button/Button";
import { useNavigate } from "react-router-dom";

const UserInquiryWritePage = () => {
  const categorySelectData = [
    {
      value: "계정 및 인증",
    },
    {
      value: "설문 설계 및 기능",
    },
    {
      value: "배포 및 수집",
    },
    {
      value: "데이터 및 분석",
    },
    {
      value: "기타",
    },
  ];
  const modalRef = useRef();
  const [isSecret, setIsSecret] = useState(false);
  const navigate = useNavigate();
  const handleSecretChange = (e) => {
    if (e.target.checked) {
      // 체크박스를 켤 때는 먼저 모달을 띄워 사용자 확인을 받음
      modalRef.current.showModal();
    } else {
      // 체크를 끌 때는 즉시 상태 반영
      setIsSecret(false);
    }
  };

  const handleConfirm = () => {
    // 모달에서 '확인'을 눌렀을 때만 실제 체크 상태를 true로 변경
    setIsSecret(true);
  };

  const handleClose = () => {
    // '취소'를 누르거나 모달을 닫으면 아무 일도 일어나지 않음 (isSecret은 계속 false)
    console.log("취소되었습니다.");
  };

  const submitHandler = () => {
    console.log("등록완료!");
    navigate("/user/inquiry/list");
  };

  return (
    <>
      <div>
        <Select options={categorySelectData} />
        <InputGroup label="제목" placeholder="제목을 입력하세요" />
        <Textarea placeholder="내용을 입력하세요" />
        <InputGroup
          label="공개 설정"
          type="checkbox"
          name="isSecret"
          value={isSecret ? ["true"] : []}
          onChange={handleSecretChange}
          options={[{ value: "true", label: "비밀글" }]}
        />
        <Button text="등록하기" onClick={submitHandler} />
      </div>

      <Modal
        dialogRef={modalRef}
        title="비밀글 설정"
        onConfirm={handleConfirm}
        onClose={handleClose}
      >
        <div>비밀글로 설정하시겠습니까?</div>
      </Modal>
    </>
  );
};
export default UserInquiryWritePage;
