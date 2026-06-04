import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../store/slices/userSlice";

const Header = () => {
  // Redux에서 인증 상태와 사용자 정보를 가져옵니다
  const { isAuthenticated, userInfo } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    // 로그아웃 시 로컬 스토리지에서 토큰 제거
    localStorage.removeItem("accessToken");
    // Redux 상태 업데이트
    dispatch(logout());
    // 4. 로그인 페이지로 강제 이동
    navigate("/login", { replace: true });
  };
  console.log("user", userInfo);
  console.log("roles : " + userInfo?.role);
  return (
    <header className="headerContainer">
      <div className="header">
        <Link className="logo" to="/">
          <img src="/KTDSLogo.svg.png" alt="logo" width="90" />
        </Link>
        <nav className="nav">
          {userInfo?.role === "ROLE_SUPER" && (
            <>
              {/* <NavLink className="nav-link" to="/addSuperManager">
                슈퍼관리자추가
              </NavLink> */}
              <NavLink className="nav-link" to="/addManager">
                관리자추가
              </NavLink>
              <NavLink className="nav-link" to="/managerList">
                관리자리스트
              </NavLink>
              <NavLink className="nav-link" to="/loginHistory">
                로그인 기록
              </NavLink>
              {/* <NavLink className="nav-link" to="/managerDetail">
                관리자 상세정보
              </NavLink> */}
            </>
          )}
          {userInfo?.role === "ROLE_MANAGER" && (
            <>
              <NavLink className="nav-link" to="/userList">
                유저리스트
              </NavLink>
              {/* <NavLink className="nav-link" to="/managerDetail">
                관리자 상세정보
              </NavLink> */}
              {/* <NavLink className="nav-link" to="/userDetail">
                유저 상세정보
              </NavLink> */}
              <NavLink className="nav-link" to="/loginHistory">
                로그인내역
              </NavLink>
              <NavLink className="nav-link" to="/manager/survey/demand/list">
                관리자-설문조회
              </NavLink>
              <NavLink className="nav-link" to="/manager/dashboard">
                고객센터-관리자
              </NavLink>
              <NavLink className="nav-link" to="/manager/env">
                관리자-환경 변수 관리
              </NavLink>
            </>
          )}
          {userInfo?.role === "ROLE_MEMBER" && (
            <>
              <NavLink className="nav-link" to="/survey">
                사용자-설문조회
              </NavLink>

              <NavLink className="nav-link" to="/user/inquiry/mainpage">
                고객센터-사용자
              </NavLink>
            </>
          )}

          {/* <NavLink className="nav-link" to="/addSuperManager">
            슈퍼관리자추가
          </NavLink>
          <NavLink className="nav-link" to="/addManager">
            관리자추가
          </NavLink>
          <NavLink className="nav-link" to="/managerList">
            관리자리스트
          </NavLink> */}
          {/* <NavLink className="nav-link" to="/userList">
            유저리스트
          </NavLink>
          <NavLink className="nav-link" to="/managerDetail">
            관리자 상세정보
          </NavLink>
          <NavLink className="nav-link" to="/userDetail">
            유저 상세정보
          </NavLink>
          <NavLink className="nav-link" to="/loginHistory">
            로그인내역
          </NavLink> */}
          {/* <NavLink className="nav-link" to="/superManagerMyPage">
            슈퍼관리자 내정보보기
          </NavLink>
          <NavLink className="nav-link" to="/managerMyPage">
            관리자 내정보보기
          </NavLink> */}
          {/* 
          <NavLink className="nav-link" to="/admin/survey/demand/list">
            관리자-설문조회
          </NavLink> */}

          {/* <NavLink className="nav-link" to="/survey">
            사용자-설문조회
          </NavLink>

          <NavLink className="nav-link" to="/manager/dashboard">
            고객센터-관리자
          </NavLink>

          <NavLink className="nav-link" to="/user/inquiry/mainpage">
            고객센터-사용자
          </NavLink>

          <NavLink className="nav-link" to="/manager/env">
            관리자-환경 변수 관리
          </NavLink> */}

          {isAuthenticated ? (
            <>
              <span className="welcome-text">
                {userInfo?.name || userInfo?.user?.name || "사용자"}님
                환영합니다!
              </span>
              <button className="btn btn-primary" onClick={logoutHandler}>
                로그아웃
              </button>
            </>
          ) : (
            <>
              <NavLink className="nav-link-btn" to="/login">
                로그인
              </NavLink>

              <NavLink className="nav-link-btn" to="/signup">
                회원가입
              </NavLink>
            </>
          )}

          {userInfo?.role === "ROLE_MEMBER" && (
            <NavLink className="nav-link-btn" to="/mypage">
              마이페이지
            </NavLink>
          )}
          {userInfo?.role === "ROLE_SUPER" && (
            <NavLink className="nav-link-btn" to="/checkPwd">
              마이페이지
            </NavLink>
          )}
          {userInfo?.role === "ROLE_MANAGER" && (
            <NavLink className="nav-link-btn" to="/checkPwd">
              마이페이지
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
