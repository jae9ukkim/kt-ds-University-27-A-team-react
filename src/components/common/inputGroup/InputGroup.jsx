import styles from "./InputGroup.module.css";

// 공통 input 컴포넌트
// 사용 방법 - SurveyDetailPage 더 자세히 알고 싶을 경우 참고
const InputGroup = ({
  label, // input 제목
  type = "text", // input 타입
  name, // input name 속성
  value, // 현재 입력 또는 선택 값
  onChange, // 값 변경 이벤트
  placeholder, // placeholder 문구
  options = [], // radio 또는 checkbox 선택지 목록
}) => {
  // radio 또는 checkbox 타입인 경우
  if (type === "radio" || type === "checkbox") {
    return (
      // input 그룹 전체 영역
      <div className={styles.group}>
        {/* 그룹 제목 */}
        {label && <p className={styles.label}>{label}</p>}

        {/* 선택지 영역 */}
        <div className={styles.optionGroup}>
          {/* 선택지 목록 출력 */}
          {options.map((option) => (
            // 개별 선택지 영역
            <label key={option.value} className={styles.optionLabel}>
              {/* 선택 input */}
              <input
                type={type}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
              />

              {/* 선택지 이름 */}
              {option.label}
            </label>
          ))}
        </div>
      </div>
    );
  }

  // 일반 input 타입(text, email, password 등)
  return (
    // input 그룹 전체 영역
    <div className={styles.group}>
      {/* input 제목 */}
      {label && <label className={styles.label}>{label}</label>}

      {/* 일반 input */}
      <input
        className={styles.input}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
};

export default InputGroup;

{
  /* 
<InputGroup
  label="이메일"
  type="email"
  name="email"
  value={email}
  onChange={handleChange}
/>

<InputGroup
  label="비밀번호"
  type="password"
  name="password"
  value={password}
  onChange={handleChange}
/> 

=> 이런 느낌으로 사용하시면 됩니다.
*/
}
