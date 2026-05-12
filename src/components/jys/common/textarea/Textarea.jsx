import styles from "./Textarea.module.css";

// 서술형_입력형
const Textarea = ({ placeholder }) => {
  return (
    <textarea className={styles.surveyTextarea} placeholder={placeholder} />
  );
};

export default Textarea;
