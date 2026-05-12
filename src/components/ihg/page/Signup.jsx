import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";

const registeredUsers = {
  ids: ["admin123", "testuser", "member01"],
  emails: ["admin@company.com", "test@company.com", "member@company.com"],
};

const companyOptions = [
  "직접 입력",
  "삼성전자",
  "LG전자",
  "현대자동차",
  "카카오",
];

const validatePassword = (password) => {
  const lengthCheck = password.length >= 8;
  const lowerCheck = /[a-z]/.test(password);
  const upperCheck = /[A-Z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return lengthCheck && lowerCheck && upperCheck && numberCheck && specialCheck;
};

const Signup = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [company, setCompany] = useState(companyOptions[0]);
  const [customCompany, setCustomCompany] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [codeSent, setCodeSent] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [codeMessage, setCodeMessage] = useState("");

  const isLoggedIn = useMemo(() => !!localStorage.getItem("authToken"), []);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const canUseId = useMemo(() => {
    if (userId.length < 5) return false;
    if (!/^[A-Za-z0-9]+$/.test(userId)) return false;
    if (registeredUsers.ids.includes(userId)) return false;
    return true;
  }, [userId]);

  const canUseEmail = useMemo(() => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
    if (registeredUsers.emails.includes(email)) return false;
    return true;
  }, [email]);

  const selectedCompany =
    company === "직접 입력" ? customCompany.trim() : company;

  const idInfo = useMemo(() => {
    if (userId.length === 0)
      return { msg: "아이디는 5글자 이상, 특수문자 사용 불가", color: "gray" };
    if (userId.length < 5)
      return { msg: "아이디는 5글자 이상이어야 합니다.", color: "red" };
    if (!/^[A-Za-z0-9]+$/.test(userId))
      return { msg: "특수문자는 사용할 수 없습니다.", color: "red" };
    if (registeredUsers.ids.includes(userId))
      return { msg: "이미 사용 중인 아이디입니다.", color: "red" };
    return { msg: "사용 가능한 아이디입니다.", color: "green" };
  }, [userId]);

  const emailInfo = useMemo(() => {
    if (email.length === 0) {
      return { msg: "이메일을 입력해주세요.", color: "gray", isValid: false };
    }
    // 이메일 형식 검사 (정규표현식)
    const isFormatValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isFormatValid) {
      return {
        msg: "유효한 이메일 주소를 입력해주세요.",
        color: "red",
        isValid: false,
      };
    }
    // 중복 이메일 검사 (Mock Data 기준)
    if (registeredUsers.emails.includes(email)) {
      return {
        msg: "이미 사용 중인 이메일입니다.",
        color: "red",
        isValid: false,
      };
    }
    return { msg: "사용 가능한 이메일입니다.", color: "green", isValid: true };
  }, [email]);

  const canRequestAuth = emailInfo.isValid;

  const passwordInfo = useMemo(() => {
    if (password.length === 0)
      return { msg: "비밀번호를 입력해주세요.", color: "gray", isValid: false };
    if (validatePassword(password))
      return { msg: "안전한 비밀번호입니다.", color: "green", isValid: true };
    return {
      msg: "8자리 이상 소문자/대문자/숫자/특수문자를 모두 포함해야 합니다.",
      color: "red",
      isValid: false,
    };
  }, [password]);

  const handleSendEmailAuth = () => {
    if (!emailInfo.isValid) {
      alert("사용 가능한 이메일을 입력한 뒤 인증을 요청해주세요.");
      return;
    }
    const generatedCode = String(Math.floor(100000 + Math.random() * 900000));
    setAuthCode(generatedCode);
    setCodeSent(true);
    console.log(`인증번호: ${generatedCode} (실제 구현에서는 이메일로 전송)`);
    setCodeMessage("인증번호가 전송되었습니다. 이메일을 확인해주세요.");
  };

  const handleVerifyCode = () => {
    if (!codeSent) {
      setCodeMessage("먼저 인증번호를 전송해주세요.");
      return;
    }
    if (enteredCode === authCode) {
      setEmailVerified(true);
      setCodeMessage("인증이 완료되었습니다.");
    } else {
      setEmailVerified(false);
      setCodeMessage("인증번호가 잘못되었습니다. 다시 시도해주세요.");
    }
  };

  const canRegister = useMemo(() => {
    return (
      idInfo &&
      selectedCompany.length > 0 &&
      userName.trim().length > 0 &&
      emailInfo.isValid &&
      passwordInfo.isValid &&
      emailVerified
    );
  }, [
    idInfo,
    selectedCompany,
    userName,
    emailInfo,
    passwordInfo,
    emailVerified,
  ]);

  const handleRegister = (event) => {
    event.preventDefault();
    if (!canRegister) return;
    console.log("회원가입 정보:", {
      userId,
      company: selectedCompany,
      userName,
      email,
      password,
    });
    alert("회원가입이 완료되었습니다. 메인 페이지로 이동합니다.");
    navigate("/");
  };

  return (
    <div
      style={{
        maxWidth: 520,
        margin: "40px auto",
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 10,
        background: "#f9f9f9",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>회원가입</h1>
      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="userId">아이디</label>
          <input
            id="userId"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value.trim())}
            placeholder="아이디를 입력하세요"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
          {/* <div style={{ marginTop: 4, color: canUseId ? "green" : "red" }}>
            {idInfo.msg}
          </div> */}
          <Message message={idInfo.msg} color={canUseId ? "green" : "red"} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="company">회사명</label>
          <select
            id="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          >
            {companyOptions.map((companyOption) => (
              <option key={companyOption} value={companyOption}>
                {companyOption}
              </option>
            ))}
          </select>
          {company === "직접 입력" && (
            <input
              type="text"
              value={customCompany}
              onChange={(e) => setCustomCompany(e.target.value)}
              placeholder="회사명을 직접 입력하세요"
              style={{ width: "100%", padding: 8, marginTop: 8 }}
            />
          )}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="userName">회원명</label>
          <input
            id="userName"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="이름을 입력하세요"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="email">이메일</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value.trim());
              setEmailVerified(false);
              setCodeSent(false);
              setCodeMessage("");
            }}
            placeholder="이메일을 입력하세요"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
          {/* <div style={{ marginTop: 4, color: canUseEmail ? "green" : "red" }}>
            {emailInfo.msg}
          </div> */}
          <Message
            message={emailInfo.msg}
            color={canUseEmail ? "green" : "red"}
          />
          {canRequestAuth && (
            <button
              type="button"
              onClick={handleSendEmailAuth}
              disabled={codeSent} // 형식이 맞지 않거나 이미 보냈으면 비활성화
              style={{
                width: "100%",
                marginTop: 10,
                padding: "8px 12px",
                cursor: !codeSent ? "pointer" : "not-allowed",
                backgroundColor: canRequestAuth && !codeSent ? "#fff" : "#eee",
                color: canRequestAuth && !codeSent ? "#007bff" : "#999",
                border: "1px solid #ccc",
                borderRadius: 4,
              }}
            >
              이메일 인증
            </button>
          )}
        </div>

        {codeSent && (
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="authCode">인증번호</label>
            <div>
              <input
                id="authCode"
                type="text"
                value={enteredCode}
                onChange={(e) => setEnteredCode(e.target.value.trim())}
                placeholder="인증번호를 입력하세요"
                style={{
                  width: "80%",
                  padding: 8,
                  marginTop: 4,
                }}
              />
              <button
                type="button"
                onClick={handleVerifyCode}
                style={{
                  width: "15%",
                  marginTop: 10,
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                인증
              </button>
            </div>
            {/* <div
              style={{ marginTop: 4, color: emailVerified ? "green" : "red" }}
            >
              {codeMessage}
            </div> */}
            <Message
              message={codeMessage}
              color={emailVerified ? "green" : "red"}
            />
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="password">비밀번호</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호를 입력하세요"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
          {/* <div
            style={{
              marginTop: 4,
              color: validatePassword(password) ? "green" : "red",
            }}
          >
            {passwordInfo.msg}
          </div> */}
          <Message
            message={passwordInfo.msg}
            color={validatePassword(password) ? "green" : "red"}
          />
        </div>

        <button
          type="submit"
          disabled={!canRegister}
          style={{
            width: "100%",
            padding: 12,
            background: canRegister ? "#007bff" : "#ccc",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: canRegister ? "pointer" : "not-allowed",
          }}
        >
          등록하기
        </button>
      </form>
    </div>
  );
};

export default Signup;
