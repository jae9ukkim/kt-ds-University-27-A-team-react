import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../../store/slices/userSlice";

import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Message from "../../../components/common/message/Message";
import Button from "../../../components/common/button/Button";
import NotFoundPage from "../../../components/common/error/NotFoundPage";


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

    // const adminIdRef = useRef();
    // const adminPasswordRef = useRef();
    const [adminId, setAdminId] = useState("");
    const [adminPassword, setAdminPassword] = useState("");

    const [pageLoad, setPageLoad] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resError, setResError] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 1. IP 가져와서 확인하기 
    useEffect(() => {
        const initIpCheck = async () => {
            const ipData = await fetch('http://localhost:8080/api/manager/checkIp');
            const ipCheckResult = await ipData.json();

            if (ipCheckResult.result === "true") {
                console.log(ipCheckResult);
                setPageLoad(true);
            }
        }
        initIpCheck();
    }, [])

    // fetch 로그인
    const loginButtonClickHandler = async () => {
        setLoading(true);
        if (!adminId || !adminPassword) {
            setError("이메일과 비밀번호를 모두 입력해주세요.")
            setLoading(false);
            return;
        }

        const response = await fetch("http://localhost:8080/api/manager/authorization", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: adminId, pwd: adminPassword }),
        });
        console.log("API 응답:", response);
        const userResult = await response.json();
        console.log("로그인 성공:", userResult);
        if (userResult.error) {
            console.log("구라임 ", userResult.error);
            setResError(userResult.error);
            setLoading(false);
            return;
        }

        if (!userResult.url) {
            console.log(userResult.url);
        }

        localStorage.setItem("accessToken", userResult.token);
        setLoading(false);



        dispatch(loginSuccess(userResult));
        navigate("/");

    };
    return (
        pageLoad
            ?
            // 관리자 로그인 가능 IP 일 때 
            <>
                <div style={{ maxWidth: 420, margin: "0 auto", padding: 24 }}>
                    <h1 style={{ textAlign: "center", marginBottom: 24 }}>관리자 로그인 페이지</h1>
                    <div>
                        <InputGroup
                            label="아이디"
                            type="text"
                            value={adminId}
                            onChange={(e) => setAdminId(e.target.value)}
                            placeholder="아이디를 입력하세요"
                        />
                        <InputGroup
                            label="비밀번호"
                            type="password"
                            value={adminPassword}
                            onChange={(e) => setAdminPassword(e.target.value)}
                            placeholder="비밀번호를 입력하세요"
                        />
                        <div>
                            {resError && <Message message={resError} color="red" />}
                            {error && <Message message={error} color="red" />}
                        </div >
                        <div style={{ textAlign: "right" }}>
                            <Button
                                text={loading ? "로그인 중..." : "로그인"}
                                onClick={loginButtonClickHandler}
                                disabled={loading}
                            />
                        </div>
                    </div >
                </div >
            </>
            :
            // 관리자 로그인 가능 IP 가 아닐 떄

            <>
                <NotFoundPage />
            </>

    );
};

export default AdminLoginPage; 