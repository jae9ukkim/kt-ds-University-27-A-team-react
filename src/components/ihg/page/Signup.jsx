import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";
import InputGroup from "../../common/inputGroup/InputGroup";
import Button from "../../common/button/Button";
import Select from "../../common/Select/Select";

// const registeredUsers = {
//   ids: ["admin123", "testuser", "member01"],
//   emails: ["admin@company.com", "test@company.com", "member@company.com"],
// };

const companyOptions = {
  company: [{ name: "직접 입력" }],
};

const fetchCompanyOptions = async () => {
  try {
    const response = await fetch(
      "http://localhost:8080/api/company/getcompanyList",
    );
    const data = await response.json();
    console.log("회사 목록 응답:", data);
    if (Array.isArray(data.company)) {
      companyOptions.company = [
        { name: "직접 입력" },
        ...data.company.map((company) => ({ name: company })),
      ];
    } else {
      console.error("회사 목록 응답이 배열이 아닙니다:", data);
    }
  } catch (error) {
    console.error("회사 목록을 가져오는 중 오류가 발생했습니다:", error);
  } finally {
    console.log("최종 회사 옵션:", companyOptions);
  }
};

fetchCompanyOptions();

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
  const [company, setCompany] = useState(companyOptions.company[0].name);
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

  // 1. 서버 중복 여부 상태만 남깁니다.
  const [isDuplicate, setIsDuplicate] = useState(false);

  // 2. 먼저 입력된 아이디가 '서버 검사를 보낼 만한 형태'인지 동기적으로 판단합니다.
  const isFormValid = useMemo(() => {
    return userId.length >= 5 && /^[A-Za-z0-9]+$/.test(userId);
  }, [userId]);

  // 3. useEffect는 '형식이 올바를 때만' 비동기 서버 검사를 수행합니다.
  useEffect(() => {
    // 형식이 올바르지 않으면 아예 아무것도 하지 않습니다. (setState 호출 안 함)
    if (!isFormValid) return;

    const checkIdFromServer = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/member/check-id",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: userId }),
          },
        );

        const result = await response.json();

        // 비동기 콜백 함수 내부에서 setState를 하는 것은 안전합니다.
        if (result.error) {
          setIsDuplicate(true);
        } else {
          setIsDuplicate(result.isDuplicate || false);
        }
      } catch (error) {
        console.error("네트워크 에러:", error);
      }
    };

    const timer = setTimeout(() => {
      checkIdFromServer();
    }, 300);

    return () => clearTimeout(timer);
  }, [userId, isFormValid]); // 조건이 바뀔 때만 실행

  // 4. 최종 메시지 출력
  const idInfo = useMemo(() => {
    if (userId.length === 0)
      return { msg: "아이디는 5글자 이상, 특수문자 사용 불가", color: "gray" };
    if (userId.length < 5)
      return { msg: "아이디는 5글자 이상이어야 합니다.", color: "red" };
    if (!/^[A-Za-z0-9]+$/.test(userId))
      return { msg: "특수문자, 한글은 사용할 수 없습니다.", color: "red" };

    // 위의 유효성 검사들을 다 통과(isFormValid === true)했을 때만 서버 결과를 반영합니다.
    if (isDuplicate)
      return { msg: "이미 사용 중인 아이디입니다.", color: "red" };

    return { msg: "사용 가능한 아이디입니다.", color: "green" };
  }, [userId, isDuplicate]);

  // 1. 서버에서 확인한 이메일 중복 여부 상태 관리
  const [isEmailDuplicate, setIsEmailDuplicate] = useState(false);

  // 2. 이메일 형식(정규식)이 올바른지 동기적으로 먼저 판단 (useMemo)
  const isEmailFormatValid = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }, [email]);

  // 3. 형식이 올바를 때만 디바운싱(300ms)을 거쳐 서버에 중복 검사 요청
  useEffect(() => {
    if (!isEmailFormatValid) return;

    const checkEmailFromServer = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/member/check-email",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email }), // memberCheckVO.getEmail()로 매핑됨
          },
        );

        const result = await response.json();
        console.log("이메일 중복 확인 응답:", result);

        // 백엔드가 보낸 message 문자열을 검사합니다.
        if (result.message === "이미 사용 중인 이메일입니다.") {
          setIsEmailDuplicate(true);
        } else {
          setIsEmailDuplicate(false); // "이메일 사용 가능"인 경우
        }
      } catch (error) {
        console.error("이메일 검증 네트워크 에러:", error);
        // 네트워크 에러 시 안전하게 중복으로 처리하거나 에러 핸들링
        setIsEmailDuplicate(true);
      }
    };

    const timer = setTimeout(() => {
      checkEmailFromServer();
    }, 300);

    return () => clearTimeout(timer);
  }, [email, isEmailFormatValid]);

  // 4. 화면에 표시할 메시지 및 유효성 최종 판단 (useMemo)
  const emailInfo = useMemo(() => {
    if (email.length === 0) {
      return { msg: "이메일을 입력해주세요.", color: "gray", isValid: false };
    }

    if (!isEmailFormatValid) {
      return {
        msg: "유효한 이메일 주소를 입력해주세요.",
        color: "red",
        isValid: false,
      };
    }

    // 형식이 맞고, 서버에서 중복이라고 판정된 경우
    if (isEmailDuplicate) {
      return {
        msg: "이미 사용 중인 이메일입니다.",
        color: "red",
        isValid: false,
      };
    }

    return { msg: "사용 가능한 이메일입니다.", color: "green", isValid: true };
  }, [email, isEmailFormatValid, isEmailDuplicate]);

  // 5. 인증 요청 가능 여부 (기존 로직 그대로 유지)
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

  const selectedCompany =
    company === "직접 입력" ? customCompany.trim() : company;

  // 1. 입력값에 따라 기존 회사 목록에서 필터링하는 로직 (단, '직접 입력'은 제외)
  const filteredCompanies =
    customCompany.trim() !== ""
      ? companyOptions.company.filter((item) => {
          // 데이터 안정성을 위해 item과 item.name이 존재하는지 체크
          if (!item || !item.name) return false;

          const companyName = String(item.name);

          return (
            companyName !== "직접 입력" &&
            companyName.toLowerCase().includes(customCompany.toLowerCase())
          );
        })
      : [];

  // 2. 추천된 회사를 클릭했을 때 실행될 핸들러
  const handleSuggestionClick = (selectedCompanyName) => {
    // Select 박스의 값을 해당 회사명으로 변경
    setCompany(selectedCompanyName);
    // (선택사항) input 창의 텍스트도 깨끗하게 정리하거나 해당 값으로 채워줍니다.
    setCustomCompany("");
  };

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

  const handleRegister = async () => {
    const response = await fetch("http://localhost:8080/api/member/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: userId,
        company: selectedCompany,
        name: userName,
        email,
        pwd: password,
      }),
    });

    const result = await response.json();
    console.log("회원가입 응답:", result);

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
    <div style={{ maxWidth: "50%", margin: "0 auto", padding: "1rem" }}>
      <h1 style={{ marginBottom: 20 }}>회원가입</h1>
      <div onSubmit={handleRegister}>
        <div style={{ marginBottom: 16 }}>
          <InputGroup
            label="아이디"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value.trim())}
            placeholder="아이디를 입력하세요"
          />
          <Message message={idInfo.msg} color={idInfo.color} />
        </div>

        <div style={{ marginBottom: 16, position: "relative" }}>
          <label htmlFor="company">회사명</label>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              paddingBottom: 12,
            }}
          >
            {/* value 속성을 연결해 주어야 클릭 시 Select UI가 동기화됩니다 */}
            <Select
              options={companyOptions.company}
              value={company}
              onChange={(e) => {
                // 커스텀 Select 라이브러리에 따라 e.target.value 일 수도 있고 그냥 value 일 수도 있습니다.
                const val = e.target ? e.target.value : e;
                setCompany(val);
              }}
              variant="cancel"
            />
          </div>

          {company === "직접 입력" && (
            <div style={{ position: "relative" }}>
              <input
                type="text"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                placeholder="회사명을 직접 입력하세요"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  backgroundColor: "var(--color-white)",
                  fontSize: "var(--font-size-md)",
                  color: "var(--color-gray-900)",
                  outline: "none",
                  transition:
                    "border-color var(--transition-fast), box-shadow var(--transition-fast)",
                }}
              />

              {/* 3. 필터링된 결과가 있을 때 아래에 목록을 나열해 줍니다 */}
              {filteredCompanies.length > 0 && (
                <ul
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    zIndex: 10,
                    backgroundColor: "var(--color-white)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-sm)",
                    listStyle: "none",
                    padding: 0,
                    margin: "4px 0 0 0",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                    maxHeight: "150px",
                    overflowY: "auto",
                  }}
                >
                  {filteredCompanies.map((item) => (
                    <li
                      key={item.name} // 💡 item.value 대신 item.name 사용
                      onClick={() => handleSuggestionClick(item.name)} // 💡 item.value 대신 item.name 사용
                      style={{
                        padding: "10px 14px",
                        cursor: "pointer",
                        borderBottom: "1px solid var(--color-gray-100)",
                        fontSize: "var(--font-size-md)",
                        color: "var(--color-gray-900)",
                      }}
                      onMouseEnter={(e) =>
                        (e.target.style.backgroundColor =
                          "var(--color-gray-100)")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.backgroundColor = "transparent")
                      }
                    >
                      {item.name} {/* 💡 item.label 대신 item.name 사용 */}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div style={{ marginBottom: 16 }}>
          <InputGroup
            label="회원명"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="이름을 입력하세요"
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <InputGroup
            label="이메일"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value.trim());
              setEmailVerified(false);
              setCodeSent(false);
              setCodeMessage("");
            }}
            placeholder="이메일을 입력하세요"
          />
          <Message message={emailInfo.msg} color={emailInfo.color} />
        </div>
        <div
          style={{
            marginBottom: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {canRequestAuth && (
            <Button
              text="이메일 인증"
              onClick={handleSendEmailAuth}
              disabled={codeSent}
              variant={codeSent ? "disabled" : "primary"}
            />
          )}

          {codeSent && (
            <>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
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
                <Button text="인증" onClick={handleVerifyCode} />
              </div>
              <Message message={codeMessage} color={emailInfo.color} />
            </>
          )}
        </div>
        <div style={{ marginBottom: 16 }}>
          <InputGroup
            label="비밀번호"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호를 입력하세요"
          />
          <Message message={passwordInfo.msg} color={passwordInfo.color} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button
            text="등록하기"
            onClick={handleRegister}
            disabled={!canRegister}
            variant={canRegister ? "primary" : "disabled"}
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
