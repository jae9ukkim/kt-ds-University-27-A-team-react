import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import NotFoundPage from "../../../components/common/error/NotFoundPage";
import Message from "../../../components/common/message/Message";
import Button from "../../../components/common/button/Button";
import InputGroup from "../../../components/common/inputGroup/InputGroup";

const OTUChangePassword = () => {
    // Local Storage에   accessToken 값만 있으면 인증이 되었다 보니까
    // URL 은 Hash 값(빠르고 짧은거 암거나), Token 에 로그인 후 발급되는 Token과는 다른 값을 넣어주기

    // 아님 ProtectedRoute에서 뺴거나

    const { token } = useParams();
    const [curpwd, setCurPwd] = useState("");
    const [chgpwd, setChgPwd] = useState("");
    const [error, setError] = useState("");
    const [pageLoad, setPageLoad] = useState(false);

    // 1. 일단 오자마자 토큰을 이용해서 fecth를 통해 유효한 사용자인지 확인해야할 것 같다 
    useEffect(() => {
        const tickValidationCheck = async () => {
            console.log("tickValidationCheck");
            const fetchResult = await fetch(`http://localhost:8080/api/manager/ticketvalidation/${token}`);

            console.log(fetchResult);
            const fetchValue = await fetchResult.json();
            console.log(fetchValue);
            if (fetchValue.result === "true") {
                setPageLoad(true);
            }
        }
        tickValidationCheck();

    }, [])
    const changePwdHandler = async () => {
        const response = await fetch("http://localhost:8080/api/manager/changepwd", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token, pwd: chgpwd }),
        });
        const result = response.json();
        console.log(result);
        if (result.error) {
            console.log("비번 변경 에러");
            return;
        }

        alert("비밀번호가 변경되었습니다 ");
    }

    return (
        pageLoad
            ?
            // 티켓 유효성 검사 성공
            <>
                <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
                    <h1 style={{ marginBottom: "16px" }}> 비밀번호 변경</h1>
                    <div>
                        <InputGroup
                            label="새 비밀번호"
                            type="password"
                            value={curpwd}
                            onChange={(e) => setCurPwd(e.target.value)}
                            placeholder="새 비밀번호를 입력하세요"
                        />
                        <InputGroup
                            label="새 비밀번호 확인"
                            type="password"
                            value={chgpwd}
                            onChange={(e) => setChgPwd(e.target.value)}
                            placeholder="새 비밀번호를 다시 입력하세요"
                        />
                    </div>
                    {curpwd.length > 10 && (curpwd === chgpwd ? <Message message="비밀번호가 일치합니다." color="green" /> : <Message message="비밀번호가 일치하지 않습니다." color="red" />)}
                    {error && <Message message={error} color="red" />}
                    <Button
                        text="비밀번호 변경"
                        onClick={changePwdHandler}
                    />
                </div>
            </>
            :
            // 티켓 유효성 검사 실패 
            <>
                <NotFoundPage />
            </>
    );
};

export default OTUChangePassword;
