import { BrowserRouter, Routes, Route } from "react-router-dom";
import SurveyMainPage from "./pages/SurveyMainPage/SurveyMainPage";
import SurveyDetailPage from "./pages/SurveyDetailPage/SurveyDetailPage";

const SurveyMainLink = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SurveyMainPage />} />

        <Route path="/survey/:surveyId" element={<SurveyDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
};
export default SurveyMainLink;
