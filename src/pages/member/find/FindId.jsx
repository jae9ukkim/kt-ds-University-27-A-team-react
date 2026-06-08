import InputGroup from "@common/inputGroup/InputGroup";
import Button from "@common/button/Button";
import Message from "@common/message/Message";
import { useFindIdForm } from "./useFindIdForm";
import styles from "./FindId.module.css";

const FindId = () => {
  const {
    company,
    setCompany,
    name,
    setName,
    email,
    setEmail,
    info,
    loading,
    handleSubmit,
    goToLogin,
  } = useFindIdForm();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>아이디 찾기</h1>

      <form onSubmit={handleSubmit}>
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
            text={loading ? "조회 중..." : "찾기"}
            type="submit"
            disabled={loading}
          />
        </div>
      </form>

      {info.msg && <Message message={info.msg} color={info.color} />}

      <div className={styles.footerContainer}>
        <Button text="로그인 하러 가기" type="button" onClick={goToLogin} />
      </div>
    </div>
  );
};

export default FindId;
