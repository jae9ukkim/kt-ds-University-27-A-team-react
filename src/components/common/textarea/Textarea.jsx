import styles from "./Textarea.module.css";

// 서술형_입력형
const Textarea = ({ placeholder }) => {
  return (
    // placeholder : 내용 설명 넣을 경우 이걸 통해서 넣어주기
    <textarea className={styles.surveyTextarea} placeholder={placeholder} />
  );
};

export default Textarea;
