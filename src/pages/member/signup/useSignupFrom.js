// hooks/useSignupForm.js
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  checkMemberEmail,
  checkMemberId,
  getCompanyList,
  sendEmailAuthCode,
  signupMember,
} from "@api/memberFetch.js";

const validatePassword = (password) => {
  const lengthCheck = password.length >= 8;
  const lowerCheck = /[a-z]/.test(password);
  const upperCheck = /[A-Z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return lengthCheck && lowerCheck && upperCheck && numberCheck && specialCheck;
};

export const useSignupForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userId: "",
    company: "직접 입력",
    customCompany: "",
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [authStatus, setAuthStatus] = useState({
    codeSent: false,
    authCode: "",
    enteredCode: "",
    emailVerified: false,
    message: "",
    messageColor: "gray",
  });

  const [companyList, setCompanyList] = useState([{ name: "직접 입력" }]);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [isEmailDuplicate, setIsEmailDuplicate] = useState(false);

  // 구조 분해 할당으로 가독성 및 컴포넌트 호환성 유지
  const {
    userId,
    company,
    customCompany,
    userName,
    email,
    password,
    confirmPassword,
  } = formData;
  const {
    codeSent,
    authCode,
    enteredCode,
    emailVerified,
    message: codeMessage,
    messageColor: codeMessageColor,
  } = authStatus;

  // 폼 입력 변경 공통 핸들러
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // 로그인 여부 체크
  const isLoggedIn = useMemo(() => !!localStorage.getItem("authToken"), []);
  useEffect(() => {
    if (isLoggedIn) navigate("/");
  }, [isLoggedIn, navigate]);

  // 회사 목록 로드
  useEffect(() => {
    const fetchCompanyOptions = async () => {
      try {
        const data = await getCompanyList();
        if (Array.isArray(data.company)) {
          setCompanyList([
            { name: "직접 입력" },
            ...data.company.map((c) => ({ name: c })),
          ]);
        }
      } catch (error) {
        console.error("회사 목록 로드 실패:", error);
      }
    };
    fetchCompanyOptions();
  }, []);

  // --- 아이디 디바운스 및 유효성 검사 ---
  const isIdFormatValid = useMemo(
    () => userId.length >= 5 && /^[A-Za-z0-9]+$/.test(userId),
    [userId],
  );

  useEffect(() => {
    if (userId.length === 0 || !isIdFormatValid) return;

    const timer = setTimeout(async () => {
      try {
        const result = await checkMemberId(userId);
        setIsDuplicate(result.error ? true : result.isDuplicate || false);
      } catch {
        setIsDuplicate(true);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [userId, isIdFormatValid]);

  const idInfo = useMemo(() => {
    if (userId.length === 0)
      return {
        msg: "아이디는 5글자 이상, 특수문자 사용 불가",
        color: "gray",
        isValid: false,
      };
    if (userId.length < 5)
      return {
        msg: "아이디는 5글자 이상이어야 합니다.",
        color: "red",
        isValid: false,
      };
    if (!/^[A-Za-z0-9]+$/.test(userId))
      return {
        msg: "특수문자, 한글은 사용할 수 없습니다.",
        color: "red",
        isValid: false,
      };
    if (isDuplicate)
      return {
        msg: "이미 사용 중인 아이디입니다.",
        color: "red",
        isValid: false,
      };
    return { msg: "사용 가능한 아이디입니다.", color: "green", isValid: true };
  }, [userId, isDuplicate]);

  // --- 이메일 디바운스 및 유효성 검사 ---
  const isEmailFormatValid = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    [email],
  );

  useEffect(() => {
    if (email.length === 0 || !isEmailFormatValid) return;

    const timer = setTimeout(async () => {
      try {
        const result = await checkMemberEmail(email);
        setIsEmailDuplicate(result.message === "이미 사용 중인 이메일입니다.");
      } catch {
        setIsEmailDuplicate(true);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [email, isEmailFormatValid]);

  const emailInfo = useMemo(() => {
    if (email.length === 0)
      return { msg: "이메일을 입력해주세요.", color: "gray", isValid: false };
    if (!isEmailFormatValid)
      return {
        msg: "유효한 이메일 주소를 입력해주세요.",
        color: "red",
        isValid: false,
      };
    if (isEmailDuplicate)
      return {
        msg: "이미 사용 중인 이메일입니다.",
        color: "red",
        isValid: false,
      };
    return { msg: "사용 가능한 이메일입니다.", color: "green", isValid: true };
  }, [email, isEmailFormatValid, isEmailDuplicate]);

  // --- 비밀번호 검사 ---
  const passwordInfo = useMemo(() => {
    if (password.length === 0)
      return { msg: "비밀번호를 입력해주세요.", color: "gray", isValid: false };
    if (!validatePassword(password))
      return {
        msg: "8자리 이상 소문자/대문자/숫자/특수문자를 모두 포함해야 합니다.",
        color: "red",
        isValid: false,
      };
    return { msg: "안전한 비밀번호입니다.", color: "green", isValid: true };
  }, [password]);

  const confirmPasswordInfo = useMemo(() => {
    if (confirmPassword.length === 0)
      return {
        msg: "비밀번호를 한 번 더 입력해주세요.",
        color: "gray",
        isValid: false,
      };
    if (password !== confirmPassword)
      return {
        msg: "비밀번호가 일치하지 않습니다.",
        color: "red",
        isValid: false,
      };
    return { msg: "비밀번호가 일치합니다.", color: "green", isValid: true };
  }, [password, confirmPassword]);

  // --- 회사 필터링 로직 ---
  const selectedCompany =
    company === "직접 입력" ? customCompany.trim() : company;

  const filteredCompanies = useMemo(() => {
    if (customCompany.trim() === "") return [];
    return companyList.filter((item) => {
      if (!item || !item.name) return false;
      const name = String(item.name);
      return (
        name !== "직접 입력" &&
        name.toLowerCase().includes(customCompany.toLowerCase())
      );
    });
  }, [customCompany, companyList]);

  // --- 핸들러 함수들 ---
  const handleSelectCompany = (val) => {
    setFormData((prev) => ({
      ...prev,
      company: val,
      customCompany: val !== "직접 입력" ? "" : prev.customCompany,
    }));
  };

  const handleSendEmailAuth = async () => {
    if (!emailInfo.isValid) return;
    try {
      const result = await sendEmailAuthCode(email, "MCE");
      setAuthStatus((prev) => ({
        ...prev,
        authCode: result.generatedCode,
        codeSent: true,
        message: "인증번호가 전송되었습니다. 이메일을 확인해주세요.",
        messageColor: "green",
      }));
    } catch {
      setAuthStatus((prev) => ({
        ...prev,
        message: "인증번호 전송에 실패했습니다.",
        messageColor: "red",
      }));
    }
  };

  const handleVerifyCode = () => {
    if (!codeSent) return;

    const isCorrect = enteredCode === authCode;
    setAuthStatus((prev) => ({
      ...prev,
      emailVerified: isCorrect,
      message: isCorrect
        ? "이메일 인증이 완료되었습니다."
        : "인증번호가 잘못되었습니다. 다시 시도해주세요.",
      messageColor: isCorrect ? "green" : "red",
    }));
  };

  const canRegister = useMemo(() => {
    return (
      idInfo.isValid &&
      selectedCompany.length > 0 &&
      userName.trim().length > 0 &&
      emailInfo.isValid &&
      passwordInfo.isValid &&
      confirmPasswordInfo.isValid &&
      emailVerified
    );
  }, [
    idInfo.isValid,
    selectedCompany,
    userName,
    emailInfo.isValid,
    passwordInfo,
    confirmPasswordInfo,
    emailVerified,
  ]);

  const handleRegister = async (e) => {
    if (e) e.preventDefault();
    if (!canRegister) {
      alert("회원가입 양식을 모두 올바르게 작성해주세요.");
      return;
    }

    try {
      const result = await signupMember({
        id: userId,
        company: selectedCompany,
        name: userName,
        email,
        pwd: password,
      });

      if (result.error) {
        alert(result.error || "회원가입에 실패했습니다.");
        return;
      }

      alert("회원가입이 완료되었습니다.");
      navigate("/");
    } catch {
      alert("회원가입 중 오류가 발생했습니다.");
    }
  };

  return {
    userId,
    setUserId: (val) => handleInputChange("userId", val),
    companyList,
    company,
    handleSelectCompany,
    customCompany,
    setCustomCompany: (val) => handleInputChange("customCompany", val),
    filteredCompanies,
    handleSuggestionClick: (val) => handleInputChange("company", val),
    userName,
    setUserName: (val) => handleInputChange("userName", val),
    email,
    setEmail: (val) => {
      handleInputChange("email", val);
      setAuthStatus({
        codeSent: false,
        authCode: "",
        enteredCode: "",
        emailVerified: false,
        message: "",
        messageColor: "gray",
      });
    },
    password,
    setPassword: (val) => handleInputChange("password", val),
    confirmPassword,
    setConfirmPassword: (val) => handleInputChange("confirmPassword", val),
    codeSent,
    enteredCode,
    setEnteredCode: (val) =>
      setAuthStatus((prev) => ({ ...prev, enteredCode: val })),
    emailVerified,
    codeMessage,
    codeMessageColor,
    idInfo,
    emailInfo,
    passwordInfo,
    confirmPasswordInfo,
    canRequestAuth: emailInfo.isValid,
    canRegister,
    handleSendEmailAuth,
    handleVerifyCode,
    handleRegister,
  };
};

export default useSignupForm;
