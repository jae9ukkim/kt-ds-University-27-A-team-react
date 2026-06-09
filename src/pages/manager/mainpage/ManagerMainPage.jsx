import { fetchMySurveysManager } from "@api/surveyManagerFetch";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./ManagerMainPage.module.css";
import Table from "@common/table/Table";

// 매니저패치에 fetchMySurveys 로 내꺼 가져오기
const ManagerMainPage = () => {
    const navigate = useNavigate();
    const [data, setdata] = useState();

    const typeMap = { DMD: "demand", STFC: "satisfaction", "BFAF": "pre-post" };

    // 에러 공통 처리 함수
    const handleError = (error) => {
        console.error("설문 목록 조회 실패", error);
        if (error.status === 401) {
            localStorage.removeItem("accessToken");
            navigate("/login");
        }
    };
    const naviHandler = (srvyId, srvyType) => {
        const stype = typeMap[srvyType];
        navigate(`/manager/survey/${stype}/surveyView/${srvyId}`);
    };

    useEffect(() => {
        const resultData = async () => {
            const result = await fetchMySurveysManager();
            console.log("asd");
            console.log(result.result);
            setdata(result.result);
        }
        resultData();
        console.log(data);
    }, []);

    const columns = [
        { header: "번호", key: "rownum" },
        {
            header: "설문 제목", key: "srvyTtl", render: (item) => (
                <Link to={`/manager/survey/${typeMap[item.srvyType]}/surveyView/${item.srvyId}`}
                    className={styles.actionLink}>
                    {item.srvyTtl}
                </Link>
            )
        },
        { header: "상태", key: "state" },
        { header: "설문 기간", key: "srvyDate", render: (item) => `${item.bgngDt} ~ ${item.endDt}` },
    ]
    return (
        <>
            <div>
                <div>
                    <h1> 등록한 설문 목록 </h1>
                    <p> 작성중이거나 등록된 설문 목록을 표시합니다. </p>
                </div>
                <Table
                    columns={columns}
                    data={data}
                />
            </div>
        </>
    );
};

export default ManagerMainPage;