// URL   :  http://localhost:5173/alsvy/survey/서베이아디?memberId=&URL&

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { loginSuccess } from "../../../store/slices/userSlice";
import { useDispatch } from "react-redux";

const AutoLogin = () => {
    console.log("AutoLogin");
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [memberId, setId] = useSearchParams();

    const id = memberId.get("memberId");

    console.log(location);
    console.log(id);
    const autoLoginAction = async () => {
        console.log("http://localhost:8080/api/member/autoLogin/${id}");

        const response = await fetch(`http://localhost:8080/api/member/auto-login/${id}`);
        console.log("reposne  :  ");
        console.log(response);
        const result = await response.json();
        console.log(result);
        if (result.error) {
            return;
        }
        localStorage.setItem("accessToken", result.accessToken);

        // 3. 리덕스 상태를 강제로 업데이트 (이 순간 Header의 UI가 실시간으로 바뀜) 
        dispatch(loginSuccess(result));

        // 4. 순간이동 
        navigate(location.pathname.substring(6));
    }

    autoLoginAction();

    // 자동 로그인 중 이니까 Loading Page ... 
    return (
        <>
            <div className="container">
                <div style={{ borderStyle: "solid", borderColor: "#AAA", maxWidth: 640, margin: "0 auto", padding: 24 }}>

                    <h1 style={{ color: "#555" }}> 로딩 중 입니다...  </h1>
                    <div> 잠시만 기다려 주세요. </div>

                </div>
            </div>
        </>
    );
};

export default AutoLogin; 