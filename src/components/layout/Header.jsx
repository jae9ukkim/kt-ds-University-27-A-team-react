import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../ihg/store/slices/userSlice";

const Header = () => {
  // Redux에서 인증 상태와 사용자 정보를 가져옵니다
  const { isAuthenticated, userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const localToken = localStorage.getItem("accessToken"); // 로컬 스토리지에서 토큰 확인
  console.log("Header: localToken =", localToken); // 디버그 로그
  if (localToken) {
    // 토큰이 존재하면 인증 상태를 유지하도록 설정
    // (실제 애플리케이션에서는 토큰 유효성 검사도 필요)
    console.log("Header: User is authenticated based on localToken");
  }
  const logoutHandler = () => {
    // 로그아웃 시 로컬 스토리지에서 토큰 제거
    localStorage.removeItem("accessToken");
    // Redux 상태 업데이트
    dispatch(logout());
    // 4. 로그인 페이지로 강제 이동
    // replace: true를 주면 뒤로가기를 눌렀을 때 다시 '로그아웃된 메인'으로 오는 것을 방지합니다.
    navigate("/login", { replace: true });
  };

  return (
    <header
      style={{
        borderBottom: "1px solid #ccc",
        display: "flex",
        gap: "10px",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
      }}
    >
      <Link style={{ textDecoration: "none", color: "black" }} to="/">
        로고(메인)
      </Link>
      <nav>
        {isAuthenticated ? (
          <>
            <span>{userInfo?.userName}님 환영합니다!</span>
            <button onClick={logoutHandler}>로그아웃</button>
          </>
        ) : (
          <>
            <NavLink
              style={() => ({
                textDecoration: "none",
                color: "black",
                paddingRight: "10px",
              })}
              to="/survey"
            >
              사용자-설문조회
            </NavLink>
            <NavLink
              style={() => ({
                textDecoration: "none",
                color: "black",
                paddingRight: "10px",
              })}
              to="/manager/inquiry/page"
            >
              고객센터-관리자
            </NavLink>
            <NavLink
              style={() => ({
                textDecoration: "none",
                color: "white",
                paddingRight: "10px",
              })}
              to="/user/inquiry/mainpage"
            >
              고객센터-사용자
            </NavLink>
            <NavLink
              style={() => ({
                textDecoration: "none",
                color: "white",
                paddingRight: "10px",
              })}
              to="/login"
            >
              로그인
            </NavLink>
            <NavLink
              style={() => ({
                textDecoration: "none",
                color: "black",
                paddingRight: "10px",
              })}
              to="/signup"
            >
              회원가입
            </NavLink>
          </>
        )}

        {isAuthenticated && (
          <NavLink
            style={() => ({
              textDecoration: "none",
              color: "black",
              paddingRight: "10px",
            })}
            to="/mypage"
          >
            마이페이지
          </NavLink>
        )}
      </nav>
    </header>
  );
};

export default Header;
