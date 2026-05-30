import { useEffect, useState } from "react";
import ParticipantsListHeader from "../../../pages/manager/survey/participantsList/ParticipantsListHeader.jsx";
import ParticipantsListMain from "../../../pages/manager/survey/participantsList/ParticipantsListMain.jsx";
import { useDispatch } from "react-redux";
import { getSurveyParticipants } from "../../../pages/manager/survey/fetch/surveyFetch.js";
import {
  setCounts,
  setMembers,
} from "../../../store/slices/participantsSlice.js";
import { useParams } from "react-router-dom";

const SurveyParticipantsListLayout = () => {
  const { surveyId } = useParams();
  const dispatch = useDispatch();
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadParticipants = async () => {
      setError(null);
      try {
        const data = await getSurveyParticipants(surveyId);
        if (data && data.result) {
          const result = data.result;

          // Normalize backend member objects to the shape expected by the UI:
          // { company, member, participation(boolean), date }
          const normalizedMembers = (result.members || []).map((m) => ({
            company: m.company || m.COMPANY || "",
            member: m.member || m.name || m.NAME || "",
            participation:
              m.participation === 1 ||
              m.participation === "1" ||
              m.participation === true,
            rspDate: m.rspDate || m.RSP_DATE || "-",
          }));

          dispatch(setMembers(normalizedMembers));

          dispatch(
            setCounts({
              total: Number(result.totalCount) || 0,
              participated: Number(result.participatedCount) || 0,
              notParticipated: Number(result.notParticipatedCount) || 0,
            }),
          );
        }
      } catch (e) {
        setError(
          e.message ||
            "참여자 목록을 불러오는 데 실패했습니다. 잠시 후 다시 시도해주세요.",
        );
      }
    };

    if (surveyId) {
      loadParticipants();
    }
  }, [surveyId, dispatch]);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <>
      <ParticipantsListHeader />
      <ParticipantsListMain />
    </>
  );
};

export default SurveyParticipantsListLayout;
