import styles from "./Button.module.css";

// 공통 버튼 컴포넌트
// 사용 방법 - SurveyDetailPage 확인 하기 모를경우
const Button = ({
  text, // 무슨 버튼인지
  onClick, // 클릭이벤트
  type = "button",
  variant = "primary", // module.css 적용 결정 - css 이름 확인
}) => {
  return (
    <button type={type} className={styles[variant]} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
