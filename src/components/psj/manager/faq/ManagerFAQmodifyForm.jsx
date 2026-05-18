import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import Select from "../../../common/Select/Select";
import Textarea from "../../../common/textarea/Textarea";

const ManagerFAQmodifyForm = () => {
  const categorySelectData = [
    {
      value: "서비스 이용/오류",
    },
    {
      value: "개선 제안",
    },
    {
      value: "데이터 요청",
    },
    {
      value: "보안/신고",
    },
  ];

  const onModifyHandler = () => {
    console.log("등록완료");
  };

  return (
    <>
      <div>
        <Select options={categorySelectData} />
        <InputGroup label="제목" type="text" name="title" />
        <label>답변</label>
        <Textarea placeholder="내용을 입력하세요" />
        <Button text="수정하기" onClick={onModifyHandler} variant="primary" />
      </div>
    </>
  );
};
export default ManagerFAQmodifyForm;
