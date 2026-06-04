import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getFaqs } from "../../api/inquiryfetch";

// [비동기 Thunk] FAQ 목록 및 카테고리 조회
export const fetchFaqs = createAsyncThunk(
  "faq/fetchFaqs",
  async (_, thunkAPI) => {
    try {
      const data = await getFaqs();
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err,
        "데이터를 불러오는 데 실패했습니다.",
      );
    }
  },
);

const initialState = {
  faqList: [],
  categoryOptions: [],
  selectedCategory: "",
  currentPage: 1,
  itemPerPage: 10,
  loading: true,
  error: null,
};

const faqSlice = createSlice({
  name: "faq",
  initialState,
  reducers: {
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
  // 비동기 통신 상태 관리
  extraReducers: (builder) => {
    builder
      .addCase(fetchFaqs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.loading = false;
        state.faqList = action.payload.filtered;
        state.categoryOptions = action.payload.categories;
      })
      .addCase(fetchFaqs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedCategory, setCurrentPage, resetFilters } =
  faqSlice.actions;
export default faqSlice.reducer;
