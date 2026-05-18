import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import Select from "../../../common/Select/Select";
import Textarea from "../../../common/textarea/Textarea";

const ManagerFAQForm = () => {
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

  const onSubmitHandler = () => {
    console.log("등록완료");
  };

  return (
    <>
      <div>
        <Select options={categorySelectData} />
        <InputGroup label="제목" type="text" name="title" />
        <Textarea placeholder="내용을 입력하세요" />
        <Button text="등록하기" onClick={onSubmitHandler} variant="primary" />
      </div>
    </>
  );
};
export default ManagerFAQForm;
