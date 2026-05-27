import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { loginSuccess, logout } from "../store/slices/userSlice";

const MainLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 리덕스에 유저 정보가 이미 유지되고 있는지 확인
  const { userInfo } = useSelector((state) => state.user);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      // 1. 이미 리덕스 메모리에 유저 정보가 있다면 API 호출 없이 바로 통과
      if (userInfo) {
        setIsLoading(false);
        return;
      }

      // 2. 로컬 스토리지에서 토큰 꺼내기
      const token = localStorage.getItem("accessToken");

      // 토큰 자체가 없다면 로그인 안 한 상태이므로 로그인 페이지로 보냄
      if (!token) {
        dispatch(logout());
        navigate("/login");
        setIsLoading(false);
        return;
      }

      const decoded = token ? JSON.parse(atob(token.split(".")[1])) : null;

      const role = decoded?.role;
      const url =
        role === "ROLE_MANAGER"
          ? "http://localhost:8080/api/manager/findMe"
          : "http://localhost:8080/api/member/findMe";

      try {
        const response = await fetch(
          url,
          //일단 사용자만 접근 가능한 API로 만듬
          {
            method: "GET",
            headers: {
              Authorization: token,
              "Content-Type": "application/json",
            },
          },
        );

        const result = await response.json();

        console.log("세션 복구 API 응답:", result);

        if (!result.error) {
          // 4. 받아온 { user: { ... } } 데이터를 리덕스에 안전하게 채우기
          dispatch(loginSuccess(result));
        } else {
          // 토큰이 조작되었거나 만료된 경우 만료 처리
          alert("로그인 세션이 만료되었습니다. 다시 로그인 해주세요.");
          console.error("세션 복구 실패 - 토큰이 유효하지 않음:", result.error);
          localStorage.removeItem("accessToken"); // 깨진 토큰 청소
          dispatch(logout());
          navigate("/login");
        }
      } catch (error) {
        console.error("세션 복구 중 오류 발생:", error);
        dispatch(logout());
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, [dispatch, navigate, userInfo]);

  return (
    <div>
      <Header />
      <div className="container main-layout">
        {/* 2. 레이아웃 안의 '내용물'만 isLoading 상태에 따라 스위칭합니다 */}
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "calc(100vh - 70px)",
              fontSize: "16px",
              color: "#666",
            }}
          >
            회원 정보를 확인하는 중입니다...
          </div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
};

export default MainLayout;
