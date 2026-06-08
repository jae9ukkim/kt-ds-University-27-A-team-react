// hooks/useLoginForm.js
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@slices/userSlice";
import { loginMember } from "@api/memberFetch";

export const useLoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [credentials, setCredentials] = useState({
    id: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { id, password } = credentials;

  // 로그인 상태 체크 및 리다이렉트
  const token = localStorage.getItem("accessToken");
  const isLoggedIn = useMemo(() => !!token, [token]);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  // 입력값 변경 공통 핸들러
  const handleInputChange = (field, value) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
  };

  // 로그인 제출 핸들러
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");

    if (!id.trim() || !password.trim()) {
      setError("아이디와 비밀번호를 모두 입력해주세요.");
      return;
    }

    if (id.trim().length < 5) {
      setError("아이디는 최소 5자 이상이어야 합니다.");
      return;
    }

    setLoading(true);

    try {
      const response = await loginMember(id, password);

      // 백엔드 에러 대응
      if (response.error) {
        if (response.error === "Internal Server Error") {
          setError("아이디 또는 비밀번호가 일치하지 않습니다.");
        } else {
          setError(response.error);
        }
        return;
      }

      // 로그인 성공 처리
      localStorage.setItem("accessToken", response.accessToken);
      dispatch(loginSuccess(response));
      navigate("/");
    } catch (err) {
      console.error("로그인 에러:", err);
      setError("로그인 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return {
    id,
    setId: (val) => handleInputChange("id", val),
    password,
    setPassword: (val) => handleInputChange("password", val),
    error,
    loading,
    handleSubmit,
    navigateTo: (path) => navigate(path),
  };
};
