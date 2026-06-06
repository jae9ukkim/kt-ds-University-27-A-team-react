import { createSlice } from "@reduxjs/toolkit";

/**
 * surveySlice.js
 * Redux Toolkit을 사용하여 설문 등록 상태를 관리하는 slice
 * 상태: viewMode(현재 화면 모드), surveyFields(설문 분야 배열)
 * 액션: 화면 전환, 설문 분야/항목 추가/삭제/수정, 척도/선택 옵션 관리
 */

// 초기 상태
const initialState = {
  // 현재 화면 모드(기본firstPage)
  viewMode: "firstPage",
  surveyInfo: {
    srvyId: "",
    srvyTtl: "",
    srvySbttl: "",
    srvyUser: "",
    estmTime: "",
    bgngDt: "",
    endDt: "",
    srvyOtln: "",
    orgnSrvyId: "",
  },
  // 설문 분야 배열
  surveyFields: [{ srvyFld: "", questions: [] }],
  isSubmitted: false,
};

const surveySlice = createSlice({
  name: "survey",
  initialState,
  reducers: {
    // 화면 모드 변경 (firstPage / secondPage)
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },

    setSurveyId: (state, action) => {
      state.surveyInfo.srvyId = action.payload;
    },
    setOriginSurveyId: (state, action) => {
      state.surveyInfo.orgnSrvyId = action.payload;
    },
    // 첫번째 페이지
    setSurveyTitle: (state, action) => {
      state.surveyInfo.srvyTtl = action.payload;
    },
    setSurveySubTitle: (state, action) => {
      state.surveyInfo.srvySbttl = action.payload;
    },
    setSurveyUser: (state, action) => {
      state.surveyInfo.srvyUser = action.payload;
    },
    setEstmTime: (state, action) => {
      state.surveyInfo.estmTime = action.payload;
    },
    setSurveyBeginningDate: (state, action) => {
      state.surveyInfo.bgngDt = action.payload;
    },
    setSurveyEndDate: (state, action) => {
      state.surveyInfo.endDt = action.payload;
    },
    setSurveyOutline: (state, action) => {
      state.surveyInfo.srvyOtln = action.payload;
    },

    // 설문 분야 추가
    addSurveyField: (state) => {
      state.surveyFields.push({ srvyFld: "", questions: [] });
    },

    // 설문 분야 이름 수정
    updateSurveyField: (state, action) => {
      const { fieldIndex, value } = action.payload;
      state.surveyFields[fieldIndex].srvyFld = value;
    },

    // 설문 분야 삭제
    deleteSurveyField: (state, action) => {
      const { fieldIndex } = action.payload;
      state.surveyFields.splice(fieldIndex, 1);
    },

    // 설문 항목 추가
    addSurvey: (state, action) => {
      const { fieldIndex } = action.payload;
      state.surveyFields[fieldIndex].questions.push({
        srvyQitem: "", // 질문 내용
        qitemTypeName: "", // 유형 (척도형, 입력형, 선택형)
        requiredYn: "Y", // 필수 여부
        options: [], // 척도형 옵션 배열
        selectCount: [], // 선택형 옵션 배열
      });
    },

    // 설문 질문 수정
    updateSurvey: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].srvyQitem = value;
    },

    // 설문 항목 삭제
    deleteSurvey: (state, action) => {
      const { fieldIndex, surveyIndex } = action.payload;
      state.surveyFields[fieldIndex].questions.splice(surveyIndex, 1);
    },

    // 설문 유형 변경
    updateSurveyCategory: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].qitemTypeName =
        value;
      // 초기화
      state.surveyFields[fieldIndex].questions[surveyIndex].options = [];
      if (value === "선택형") {
        state.surveyFields[fieldIndex].questions[surveyIndex].options.push(
          {
            srvyOption: "",
            optionVal: "",
          },
          {
            srvyOption: "",
            optionVal: "",
          },
        );
      } else if (value === "척도형") {
        state.surveyFields[fieldIndex].questions[surveyIndex].options.push(
          {
            srvyOption: "매우 낮다",
            optionVal: "0",
          },
          {
            srvyOption: "낮다",
            optionVal: "1",
          },
          {
            srvyOption: "보통이다",
            optionVal: "2",
          },
          {
            srvyOption: "높다",
            optionVal: "3",
          },
          {
            srvyOption: "매우 높다",
            optionVal: "4",
          },
        );
      }
    },

    // 설문 필수 여부 변경
    updateSurveyRequired: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].requiredYn = value;
    },

    // 척도 수 설정 (예: 5 → ["", "", "", "", ""])
    setScaleCount: (state, action) => {
      const { fieldIndex, surveyIndex, count } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].options = Array(
        count,
      ).fill({ srvyOption: "", optionVal: "" });
    },

    // 척도 선택안 수정
    updateScaleOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex, value } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].options[
        optionIndex
      ] = { srvyOption: value, optionVal: optionIndex };
    },

    // 선택형 옵션 추가
    addSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].options.push({
        srvyOption: "",
        optionVal: "",
      });
    },

    // 선택형 옵션 수정
    updateSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex, value } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].options[
        optionIndex
      ] = { srvyOption: value, optionVal: optionIndex };
    },

    // 선택형 옵션 삭제
    deleteSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex } = action.payload;
      state.surveyFields[fieldIndex].questions[surveyIndex].options.splice(
        optionIndex,
        1,
      );
    },

    setSurveyInfo: (state, action) => {
      state.surveyInfo = action.payload;
    },
    setSurveyFields: (state, action) => {
      state.surveyFields = action.payload;
    },

    // 초기화
    resetSurveyState: () => {
      return initialState;
    },

    setIsSubmitted: (state) => {
      state.isSubmitted = true;
    },
  },
});

// 액션 export
export const {
  setViewMode,
  addSurveyField,
  updateSurveyField,
  deleteSurveyField,
  addSurvey,
  updateSurvey,
  deleteSurvey,
  updateSurveyCategory,
  updateSurveyRequired,
  setScaleCount,
  updateScaleOption,
  addSelectOption,
  updateSelectOption,
  deleteSelectOption,
  setSurveyId,
  setOriginSurveyId,
  setSurveyTitle,
  setSurveySubTitle,
  setSurveyUser,
  setEstmTime,
  setSurveyBeginningDate,
  setSurveyEndDate,
  setSurveyOutline,
  resetSurveyState,
  setSurveyInfo,
  setSurveyFields,
  setIsSubmitted,
} = surveySlice.actions;

// 리듀서 export
export default surveySlice.reducer;
