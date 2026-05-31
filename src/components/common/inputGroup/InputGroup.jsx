import styles from "./InputGroup.module.css";

// 공통 Input 컴포넌트
// radio / checkbox / text / email / password 모두 처리 가능
// intput useRef 필요시 수정
const InputGroup = ({
  label, // input 제목
  type = "text", // input 타입
  name, // input name 속성
  value, // 현재 값 (radio: string / checkbox: array / input: string)
  onChange, // 값 변경 이벤트
  placeholder, // placeholder 문구
  options = [], // radio, checkbox 선택지 목록
  disabled = false, // 비활성화 여부
}) => {
  // RADIO / CHECKBOX 처리 영역
  if (type === "radio" || type === "checkbox") {
    return (
      <div className={styles.group}>
        {/* 라벨 */}
        {label && <p className={styles.label}>{label}</p>}

        {/* 옵션 리스트 영역 */}
        <div className={styles.optionGroup}>
          {options.map((option) => {
            // checkbox 여부 판단
            const isCheckbox = type === "checkbox";
            // 체크 여부 계산
            const checked = isCheckbox
              ? value?.includes(option.value) // 배열 포함 여부
              : value === option.value; // radio는 단일 비교

            return (
              <label key={option.value} className={styles.optionLabel}>
                <input
                  type={type}
                  name={name}
                  value={option.value}
                  checked={checked}
                  onChange={onChange}
                  disabled={disabled}
                />

                {/* 옵션 텍스트 */}
                {option.label}
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  // 일반 INPUT (text, email, password 등)
  return (
    <div className={styles.group}>
      {label && <label className={styles.label}>{label}</label>}

      {/* 일반 input */}
      <input
        className={styles.input}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
};

export default InputGroup;

{
  /* 
일반 input 사용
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

radio, coheckBox 사용 시
hobbies: ["movie", "game"] => 데이터값이 여러 개일 경우

<InputGroup
  label="취미"
  type="checkbox"
  name="hobbies"
  value={form.hobbies}
  onChange={handleChange}
  options={[
    { value: "movie", label: "영화" },
    { value: "music", label: "음악" },
    { value: "game", label: "게임" },
  ]}
/>
=> options에 원하는 값 이름과 라벨에 데이터 이름 나와야하는 경우

<InputGroup
  label="성별"
  type="radio"
  name="gender"
  value={form.gender}
  onChange={handleChange}
  options={[
    { value: "male", label: "남성" },
    { value: "female", label: "여성" },
  ]}
/>
=> 저장된 데이터 값이 gender: "male" 일경우 남성 선택되어 있음

*/
}
