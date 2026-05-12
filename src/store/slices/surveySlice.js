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
  // 설문 분야 배열
  surveyFields: [],
};

const surveySlice = createSlice({
  name: "survey",
  initialState,
  reducers: {
    // 화면 모드 변경 (firstPage / secondPage)
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },

    // 설문 분야 추가
    addSurveyField: (state) => {
      state.surveyFields.push({ fieldName: "", surveys: [] });
    },

    // 설문 분야 이름 수정
    updateSurveyField: (state, action) => {
      const { fieldIndex, value } = action.payload;
      state.surveyFields[fieldIndex].fieldName = value;
    },

    // 설문 분야 삭제
    deleteSurveyField: (state, action) => {
      const { fieldIndex } = action.payload;
      state.surveyFields.splice(fieldIndex, 1);
    },

    // 설문 항목 추가
    addSurvey: (state, action) => {
      const { fieldIndex } = action.payload;
      state.surveyFields[fieldIndex].surveys.push({
        question: "", // 질문 내용
        category: "", // 유형 (scale, input, select)
        required: "required", // 필수 여부
        scaleCount: [], // 척도형 옵션 배열
        selectCount: [], // 선택형 옵션 배열
      });
    },

    // 설문 질문 수정
    updateSurvey: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].question = value;
    },

    // 설문 항목 삭제
    deleteSurvey: (state, action) => {
      const { fieldIndex, surveyIndex } = action.payload;
      state.surveyFields[fieldIndex].surveys.splice(surveyIndex, 1);
    },

    // 설문 유형 변경
    updateSurveyCategory: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].category = value;
    },

    // 설문 필수 여부 변경
    updateSurveyRequired: (state, action) => {
      const { fieldIndex, surveyIndex, value } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].required = value;
    },

    // 척도 수 설정 (예: 5 → ["", "", "", "", ""])
    setScaleCount: (state, action) => {
      const { fieldIndex, surveyIndex, count } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].scaleCount =
        Array(count).fill("");
    },

    // 척도 선택안 수정
    updateScaleOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex, value } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].scaleCount[
        optionIndex
      ] = value;
    },

    // 선택형 옵션 추가
    addSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].selectCount.push("");
    },

    // 선택형 옵션 수정
    updateSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex, value } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].selectCount[
        optionIndex
      ] = value;
    },

    // 선택형 옵션 삭제
    deleteSelectOption: (state, action) => {
      const { fieldIndex, surveyIndex, optionIndex } = action.payload;
      state.surveyFields[fieldIndex].surveys[surveyIndex].selectCount.splice(
        optionIndex,
        1,
      );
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
} = surveySlice.actions;

// 리듀서 export
export default surveySlice.reducer;
