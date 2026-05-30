import { createSlice } from "@reduxjs/toolkit";
// import members from "../../dummyData/manager/survey/participantsList/participantsList.json";
const initialState = {
  members: [],
  totalCount: 0,
  participatedCount: 0,
  notParticipatedCount: 0,
  filter: {
    participation: "all",
    company: "",
    pageSize: 10,
    currentPage: 1,
    sortKey: "company", // 기본 정렬은 참여사 명
    sortOrder: "asc", // 오름차순으로 진행
  },
  searchResults: [], // 검색 결과
  searchMessage: "", // 검색 메세지 ( 없으면 "검색 결과가 없습니다.")
};

const participantsSlice = createSlice({
  name: "participants",
  initialState,
  reducers: {
    setMembers: (state, action) => {
      state.members = action.payload;
    },
    setCounts: (state, action) => {
      state.totalCount = action.payload.total;
      state.participatedCount = action.payload.participated;
      state.notParticipatedCount = action.payload.notParticipated;
    },
    // 참가 인원 수 필터
    setParticipationFilter: (state, action) => {
      state.filter.participation = action.payload;
    },
    // 회사 이름 필터
    setCompanyFilter: (state, action) => {
      state.filter.company = action.payload;
    },
    // pagination pageSize 정하기
    setPageSize: (state, action) => {
      state.filter.pageSize = action.payload;
      state.filter.currentPage = 1;
    },
    // 현재 페이지
    setCurrentPage: (state, action) => {
      state.filter.currentPage = action.payload;
    },

    // 검색
    runSearch: (state) => {
      const { participation, company } = state.filter;

      let results = state.members;

      if (participation !== "all") {
        results = results.filter(
          (m) => m.participation === (participation === "true"),
        );
      }
      if (company && company.trim() !== "") {
        results = results.filter(
          (m) =>
            m.company &&
            m.company.toLowerCase().includes(company.toLowerCase()),
        );
      }

      state.searchResults = results;
      state.searchMessage = results.length === 0 ? "검색결과가 없습니다." : "";
      state.filter.currentPage = 1;

      // 검색 시 첫페이지로 초기화
      state.filter.currentPage = 1;
    },

    // 정렬
    setSort: (state, action) => {
      const { key } = action.payload;
      if (state.filter.sortKey === key) {
        // 같은 키일때 오름/내림차순 토글
        state.filter.sortOrder =
          state.filter.sortOrder === "asc" ? "desc" : "asc";
      } else {
        // 다른 키면 새 키로 오름차순 시작
        state.filter.sortKey = key;
        state.filter.sortOrder = "asc";
      }
    },
  },
});

export const {
  setCounts,
  setMembers,
  setParticipationFilter,
  setCompanyFilter,
  setPageSize,
  setCurrentPage,
  runSearch,
  setSort,
} = participantsSlice.actions;

export default participantsSlice.reducer;
