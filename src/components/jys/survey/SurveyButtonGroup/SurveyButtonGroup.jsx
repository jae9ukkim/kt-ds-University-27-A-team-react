import styles from "./SurveyButtonGroup.module.css";

// 버튼
const SurveyButtonGroup = ({ onSubmit, onCancel }) => {
  return (
    <div className={styles.buttonGroup}>
      <button className={styles.cancelButton} onClick={onCancel}>
        취소
      </button>

      <button className={styles.submitButton} onClick={onSubmit}>
        제출
      </button>
    </div>
  );
};

export default SurveyButtonGroup;
