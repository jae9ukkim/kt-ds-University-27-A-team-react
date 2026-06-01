import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "all",
  keyword: "",
  searchKeyword: "",
  currentPage: 1,
  itemPerPage: 10,
};

const surveyListSlice = createSlice({
  name: "surveyList",
  initialState,
  reducers: {
    setStatus(state, action) {
      state.status = action.payload;
      state.currentPage = 1;
    },

    setSearchKeyword(state, action) {
      state.searchKeyword = action.payload;
    },

    runSearch(state) {
      state.keyword = state.searchKeyword;
      state.currentPage = 1;
    },

    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },

    resetFilters() {
      return initialState;
    },
  },
});

export const {
  setStatus,
  setSearchKeyword,
  runSearch,
  setCurrentPage,
  resetFilters,
} = surveyListSlice.actions;

export default surveyListSlice.reducer;
