import InputGroup from "@common/inputGroup/InputGroup";
import Message from "@common/message/Message";
import Button from "@common/button/Button";
import { useLoginForm } from "./useLoginForm";
import styles from "./Login.module.css";

const Login = () => {
  const {
    id,
    setId,
    password,
    setPassword,
    error,
    loading,
    handleSubmit,
    navigateTo,
  } = useLoginForm();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>로그인</h1>

      <form onSubmit={handleSubmit}>
        <InputGroup
          label="아이디"
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="아이디를 입력하세요"
        />
        <InputGroup
          label="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호를 입력하세요"
        />

        {error && <Message message={error} color="red" />}

        <div className={styles.buttonContainer}>
          <Button
            text={loading ? "로그인 중..." : "로그인"}
            type="submit"
            disabled={loading}
          />
          <Button
            text="회원가입"
            type="button"
            onClick={() => navigateTo("/signup")}
          />
        </div>
      </form>

      <div className={styles.linkContainer}>
        <Button
          text="아이디 찾기"
          type="button"
          onClick={() => navigateTo("/find-id")}
        />
        <Button
          text="비밀번호 찾기"
          type="button"
          onClick={() => navigateTo("/find-password")}
        />
      </div>

      <div className={styles.adminContainer}>
        <Button
          text="관리자 로그인"
          type="button"
          onClick={() => navigateTo("/admin/login")}
        />
      </div>
    </div>
  );
};

export default Login;
