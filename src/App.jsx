import { BrowserRouter, Routes, Route } from "react-router-dom";
import SurveyMainPage from "./components/jys/pages/SurveyMainPage/SurveyMainPage";
import SurveyDetailPage from "./components/jys/pages/SurveyDetailPage/SurveyDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SurveyMainPage />} />

        <Route path="/survey/:surveyId" element={<SurveyDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
