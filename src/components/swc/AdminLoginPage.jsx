import { useRef } from "react";

/**
 * 
"  1. 관리자 계정으로 로그인하는 화면이 나타난다.
  2. 아이디와 비밀번호를 입력할 수 있다.
  3. 관리자로 로그인할 수 있는 IP가 아니라면 “접근할 수 없습니다” 페이지가 노출된다."
"  1. 로그인에 성공하면 메인페이지가 나타난다.
  2. 지정된 IP에서 로그인에 실패할 경우 실패 횟수가 증가한다.
  3. 5회 이상 실패할 경우 관리자 계정의 이메일로 비밀번호 재변경 이메일이 전송된다."
"  1. 비밀번호를 5회 이상 실패해 비밀번호 재변경 이메일이 도착했을 경우, 
이메일을 통해 비밀번호 변경을 할 수 있다."
 * @returns ViewPage. 
 */
const AdminLoginPage = () => {

    const adminIdRef = useRef();
    const adminPasswordRef = useRef();

    const loginButtonClickHandler = () => {
        console.log("로그인 클릭");
        console.log("Id = " + adminIdRef.current.value);
        console.log("PW = " + adminPasswordRef.current.value);
    }




    return (<>
        <div>관리자 로그인 페이지</div>

        <div className="login-box">
            <input type="text" placeholder="asd" ref={adminIdRef} />
            <input type="password" ref={adminPasswordRef} />
            <div>
                {/* 여기 Valid Check */}
            </div>
            <button type="button" onClick={loginButtonClickHandler}> Login </button>
        </div>

    </>);
};

export default AdminLoginPage; 