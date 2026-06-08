import InputGroup from "@common/inputGroup/InputGroup";
import Message from "@common/message/Message";
import Select from "@common/Select/Select";
import Button from "@common/button/Button";
import { useSignupForm } from "./useSignupFrom";
import styles from "./Signup.module.css";

const Signup = () => {
  const {
    userId,
    setUserId,
    companyList,
    company,
    handleSelectCompany,
    customCompany,
    setCustomCompany,
    filteredCompanies,
    handleSuggestionClick,
    userName,
    setUserName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    codeSent,
    enteredCode,
    setEnteredCode,
    emailVerified,
    codeMessage,
    codeMessageColor,
    idInfo,
    emailInfo,
    passwordInfo,
    confirmPasswordInfo,
    canRequestAuth,
    canRegister,
    handleSendEmailAuth,
    handleVerifyCode,
    handleRegister,
  } = useSignupForm();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>회원가입</h1>
      <form onSubmit={handleRegister}>
        {/* 아이디 */}
        <div className={styles.formGroup}>
          <InputGroup
            label="아이디"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value.trim())}
            placeholder="아이디를 입력하세요"
          />
          <Message message={idInfo.msg} color={idInfo.color} />
        </div>

        {/* 회사명 선택 */}
        <div className={`${styles.formGroup} ${styles.relativeWrapper}`}>
          <label htmlFor="company">회사명</label>
          <div className={styles.selectContainer}>
            <Select
              options={companyList}
              value={company}
              onChange={(e) =>
                handleSelectCompany(e.target ? e.target.value : e)
              }
              variant="cancel"
            />
          </div>

          {company === "직접 입력" && (
            <div className={styles.relativeWrapper}>
              <input
                type="text"
                className={styles.customInput}
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                placeholder="회사명을 직접 입력하세요"
              />
              {filteredCompanies.length > 0 && (
                <ul className={styles.suggestionList}>
                  {filteredCompanies.map((item) => (
                    <li
                      key={item.name}
                      className={styles.suggestionItem}
                      onClick={() => handleSuggestionClick(item.name)}
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* 회원명 */}
        <div className={styles.formGroup}>
          <InputGroup
            label="회원명"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="이름을 입력하세요"
          />
        </div>

        {/* 이메일 */}
        <div className={styles.formGroup}>
          <InputGroup
            label="이메일"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            placeholder="이메일을 입력하세요"
          />
          <Message message={emailInfo.msg} color={emailInfo.color} />
        </div>

        {/* 이메일 인증 */}
        <div className={styles.flexColumnGap}>
          {canRequestAuth && (
            <Button
              text={codeSent ? "인증번호 재전송" : "이메일 인증"}
              type="button"
              onClick={handleSendEmailAuth}
              variant={emailVerified ? "disabled" : "primary"}
            />
          )}

          {codeSent && (
            <>
              <div className={styles.flexRowGap}>
                <input
                  id="authCode"
                  type="text"
                  className={styles.authCodeInput}
                  value={enteredCode}
                  onChange={(e) => setEnteredCode(e.target.value.trim())}
                  placeholder="인증번호를 입력하세요"
                  disabled={emailVerified}
                />
                <Button
                  text="인증 확인"
                  type="button"
                  onClick={handleVerifyCode}
                  disabled={emailVerified}
                  variant={emailVerified ? "disabled" : "primary"}
                />
              </div>
              <Message message={codeMessage} color={codeMessageColor} />
            </>
          )}
        </div>

        {/* 비밀번호 */}
        <div className={styles.formGroup}>
          <InputGroup
            label="비밀번호"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호를 입력하세요"
          />
          <Message message={passwordInfo.msg} color={passwordInfo.color} />
        </div>

        {/* 비밀번호 확인 */}
        <div className={styles.formGroup}>
          <InputGroup
            label="비밀번호 확인"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="비밀번호를 한번 더 입력하세요"
          />
          <Message
            message={confirmPasswordInfo.msg}
            color={confirmPasswordInfo.color}
          />
        </div>

        {/* 제출 */}
        <div className={styles.submitContainer}>
          <Button
            text="등록하기"
            type="submit"
            disabled={!canRegister}
            variant={canRegister ? "primary" : "disabled"}
          />
        </div>
      </form>
    </div>
  );
};

export default Signup;
