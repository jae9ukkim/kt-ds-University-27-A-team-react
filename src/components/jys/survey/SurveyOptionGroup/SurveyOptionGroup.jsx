import styles from "./SurveyOptionGroup.module.css";

// 설문 선택지 컴포넌트
const SurveyOptionGroup = ({
  type, // input 타입 - radio 또는 checkbox 사용
  name, // 같은 그룹 이름 - radio 버튼 그룹 구분용
  options, // 선택지 목록 배열
}) => {
  return (
    // 선택지 전체 영역
    <div className={styles.optionGroup}>
      {/* 선택지 목록 출력 */}
      {options.map((option) => (
        // 개별 선택지 영역
        <label key={option.value} className={styles.optionLabel}>
          {/* 선택 input */}
          <input type={type} name={name} value={option.value} />

          {/* 선택지 이름 */}
          {option.label}
        </label>
      ))}
    </div>
  );
};

export default SurveyOptionGroup;
