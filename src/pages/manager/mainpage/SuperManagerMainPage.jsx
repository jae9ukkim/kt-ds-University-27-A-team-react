import { fetchManagerInfo, fetchMemberInfo, fetchSurvyInfo } from "@api/managerFetch";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./ManagerMainPage.module.css";
import ManagerShowTable from "./ManagerShowTable";

const SuperManagerMainPage = () => {
    const typeMap = { DMD: "demand", STFC: "satisfaction", "BFAF": "pre-post" };
    const navigator = useNavigate();
    const colums = [
        {
            header: "번호",
            key: "id",
        },
        {
            header: "이름",
            key: "name",
            render: (item) => (
                <Link to={`/loginHistory`}
                    className={styles.actionLink}>
                    {item.name}
                </Link>
            )
        },
        {
            header: "상태",
            key: "status",
        },
        {
            header: "로그인 시간",
            key: "loginDt",
        }
    ];

    const survyColums = [
        {
            header: "제목",
            key: "srvyTtl",
            render: (item) => (
                <Link to={`/manager/surveydetail/${typeMap[item.srvyType]}/surveyView/${item.srvyId}`}
                    className={styles.actionLink}>
                    {item.srvyTtl}
                </Link>
            )
        },
    ];
    const [data, setData] = useState({
        manager: {
            blockCnt: 0,
            loginHistory: [],
            userCnt: 0,
        },
        member: {
            blockCnt: 0,
            loginHistory: [],
            userCnt: 0,
        },
        survy: null,
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [managerResult, memberResult, surveyResult] = await Promise.all([
                    fetchManagerInfo(),
                    fetchMemberInfo(),
                    fetchSurvyInfo(),
                ]);
                setData({
                    manager: managerResult.result,
                    member: memberResult.result,
                    survy: surveyResult.result,
                });
            } catch (error) {
                console.error("에러", error);
            }
        };

        fetchDashboardData();
    }, []);


    const dmdCount = data.survy?.filter((survey) => survey.srvyType === "DMD").length ?? 0;
    const dmdSurvy = data.survy?.filter((survey) => survey.srvyType === "DMD") ?? [];
    const stfcCount = data.survy?.filter((survey) => survey.srvyType === "STFC").length ?? 0;
    const stfcSurvy = data.survy?.filter((survey) => survey.srvyType === "STFC") ?? [];
    const bfafCount = data.survy?.filter((survey) => survey.srvyType === "BFAF").length ?? 0;
    const bfafSurvy = data.survy?.filter((survey) => survey.srvyType === "BFAF") ?? [];

    return (
        <>

            <div>
                <h2> 현재 사용자 입니다.</h2>
            </div>
            <div className={styles.dashboard}>
                <div className={styles.userCounterSection}>
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>전체 관리자 수</span>
                            <span className={styles.state}>
                                {data.manager?.userCnt ?? 0}
                            </span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>비활성화 관리자 수</span>
                            <span className={`${styles.state} ${styles.unanswered}`}>
                                {data.manager?.blockCnt ?? 0}
                            </span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>활성화 관리자 수</span>
                            <span className={styles.state}>
                                {(data.manager.userCnt) - (data.manager.blockCnt)}
                            </span>
                        </div>

                        <div className={styles.startLoginHistory}>
                            최근 관리자 로그인 내역
                            <ManagerShowTable
                                columns={colums}
                                data={data.manager.loginHistory} />
                        </div>
                    </div>

                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>전체 멤버 수</span>
                            <span className={styles.state}>
                                {data.member.userCnt}
                            </span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>비활성화 멤버 수</span>
                            <span className={`${styles.state} ${styles.unanswered}`}>
                                {data.member.blockCnt}
                            </span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>활성화 멤버 수</span>
                            <span className={styles.state}>
                                {(data.member.userCnt) - (data.member.blockCnt)}
                            </span>
                        </div>

                        <div className={styles.startLoginHistory}>
                            최근 사용자 로그인 내역
                            <ManagerShowTable
                                columns={colums}
                                data={data.member.loginHistory} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2> 진행중인 설문 입니다.</h2>
            </div>

            <div className={styles.dashboard}>
                <div className={styles.userCounterSection}>
                    <div className={styles.startsGrid}>
                        <div className={styles.startsCard}>
                            <span className={styles.statLabel}>진행 중인 수요 설문</span>
                            <span className={styles.state}>{dmdCount}</span>
                        </div>

                        <div className={styles.startLoginHistory}>
                            수요 설문
                            <ManagerShowTable columns={survyColums} data={dmdSurvy} />
                        </div>
                    </div>

                    <div className={styles.startsGrid}>
                        <div className={styles.startsCard}>
                            <span className={styles.statLabel}>진행 중인 만족도 설문</span>
                            <span className={styles.state}>{stfcCount}</span>
                        </div>

                        <div className={styles.startLoginHistory}>
                            만족도 설문
                            <ManagerShowTable columns={survyColums} data={stfcSurvy} />
                        </div>
                    </div>

                    <div className={styles.startsGrid}>
                        <div className={styles.startsCard}>
                            <span className={styles.statLabel}>진행 중인 사전사후 설문</span>
                            <span className={styles.state}>{bfafCount}</span>
                        </div>

                        <div className={styles.startLoginHistory}>
                            사전사후 설문
                            <ManagerShowTable columns={survyColums} data={bfafSurvy} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SuperManagerMainPage;