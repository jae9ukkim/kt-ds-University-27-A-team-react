import { useSelector } from "react-redux";

function Main() {
  const userRole = useSelector((state) => state?.user?.userInfo?.role);
  console.log(userRole);
  if (userRole === "ROLE_MANAGER") {
    return (
      <div className="main-page">
        <h1>메인 페이지 입니다.</h1>
        <div>관리자 권한이 확인되었습니다.</div>
        <div>뭘 보여줘야 될까요?</div>
      </div>
    );
  }
  if (userRole === "ROLE_MEMBER") {
    return (
      <div className="main-page">
        <h1>메인 페이지 입니다.</h1>
        <div>회원 권한이 확인되었습니다.</div>
        <div>뭘 보여줘야 될까요?</div>
      </div>
    );
  }
  if (userRole === "ROLE_SUPER") {
    return (
      <div className="main-page">
        <h1>메인 페이지 입니다.</h1>
        <div>슈퍼관리자 권한이 확인되었습니다.</div>
        <div>뭘 보여줘야 될까요?</div>
      </div>
    );
  }
  return (
    <div className="main-page">
      <h1>메인 페이지 입니다.</h1>
      <div>로그인을 통해 서비스를 이용해 보세요</div>
      <div>뭘 보여줘야 될까요?</div>
    </div>
  );
}

export default Main;
