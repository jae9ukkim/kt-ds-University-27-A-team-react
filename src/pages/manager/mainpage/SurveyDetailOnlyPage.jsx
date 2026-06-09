import { useNavigate, useParams } from "react-router-dom";
import surveyStyles from "../mainpage/SurveyDetail.module.css";
import { useEffect, useState } from "react";
import {
    fetchSurveyOnlyDetail,
} from "@api/surveyManagerFetch";
import { useSurveyStep } from "../../../../src/hooks/useSurveyStep";


const SurveyDetailOnlyPage = () => {
    console.log("SurveyDetailOnlyPage");
    const { surveyType, surveyId } = useParams();
    console.log(surveyType);
    console.log(surveyId);
    const navigate = useNavigate();
    const [surveyState, setSurveyState] = useState("");
    const [surveyData, setSurveyData] = useState({});

    const isViewMode = "EXPIRED";
    /* 단계 관리 */
    const { currentStep, moveStep, setCurrentStep } = useSurveyStep(
        surveyId,
        surveyData?.fields?.length,
        isViewMode,
    );
    const currentField = surveyData?.fields?.[currentStep];

    useEffect(() => {
        const loadSurveyDetail = async () => {
            const fetchResult = await fetchSurveyOnlyDetail(surveyType, surveyId);

            setSurveyState(fetchResult.result.state);
            setSurveyData(fetchResult.result);
        };

        loadSurveyDetail();
    }, [surveyType, surveyId]);

    const {
        srvyTtl,
        questionCnt,
        estmTime,
        totalCnt,
        participantCnt,
        participationRate,
        bgngDt,
        endDt,
        surveyPeriod,
        regDt,
        regUser,
        mdfDt,
        mdfUser,
        srvyUser,
        state,
        fields,
        srvyOtln,
    } = surveyData;
    return (
        <div className={surveyStyles.container}>
            <div className={surveyStyles.surveyInfo}>
                <div className={`flex ${surveyStyles.surveyViewTitle}`}>
                    <h1>{srvyTtl}</h1>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 문항 수</div>
                    <div>{questionCnt}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>예상 완료 시간</div>
                    <div>{estmTime}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>참여율</div>
                    <div>
                        {participationRate ? participationRate : "-"} ({participantCnt}/
                        {totalCnt})
                    </div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 기간</div>
                    <div>{`${bgngDt} ~ ${endDt} (${surveyPeriod}일)`}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 등록자</div>
                    <div>{regUser}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 등록일</div>
                    <div>{regDt}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 수정자</div>
                    <div>{mdfUser}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 수정일</div>
                    <div>{mdfDt}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 신청 기관</div>
                    <div>{srvyUser}</div>
                </div>
                <div className={`flex ${surveyStyles.surveyView}`}>
                    <div>설문 개요</div>
                    <div>{srvyOtln}</div>
                </div>
            </div>
        </div>
    );
};

export default SurveyDetailOnlyPage;
