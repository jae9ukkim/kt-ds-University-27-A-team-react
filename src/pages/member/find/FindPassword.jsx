import InputGroup from "@common/inputGroup/InputGroup";
import Button from "@common/button/Button";
import Message from "@common/message/Message";
import { useFindPasswordForm } from "./useFindPasswordForm";
import styles from "./FindPassword.module.css";

const FindPassword = () => {
  const {
    id,
    setId,
    company,
    setCompany,
    name,
    setName,
    email,
    setEmail,
    info,
    loading,
    handleSubmit,
  } = useFindPasswordForm();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>비밀번호 찾기</h2>

      <form onSubmit={handleSubmit}>
        <div className={styles.inputWrapper}>
          <InputGroup
            label="아이디"
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="아이디를 입력하세요"
          />
        </div>
        <div className={styles.inputWrapper}>
          <InputGroup
            label="회사명"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="회사명을 입력하세요"
          />
        </div>
        <div className={styles.inputWrapper}>
          <InputGroup
            label="회원명"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
          />
        </div>
        <div className={styles.inputWrapper}>
          <InputGroup
            label="이메일"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력하세요"
          />
        </div>

        <div className={styles.buttonContainer}>
          <Button
            text={loading ? "요청 중..." : "찾기"}
            type="submit"
            disabled={loading}
          />
        </div>
      </form>

      {info.msg && <Message message={info.msg} color={info.color} />}
    </div>
  );
};

export default FindPassword;
