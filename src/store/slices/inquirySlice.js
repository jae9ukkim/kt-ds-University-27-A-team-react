import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  deleteMyInquiry,
  getMyInquiries,
  getAllInquiries,
  getInquiryDetail,
  getReQuestions,
  submitReInquiry,
  getInquiryCategories,
  createInquiry,
  updateInquiryDetail, // [추가] 문의 수정 API 함수 임포트
} from "../../api/inquiryfetch";

// https://velog.io/@raejoonee/createAsyncThunk

// 1. [조회] 내 문의 내역
export const fetchMyInquiries = createAsyncThunk(
  "inquiry/fetchMyInquiries",
  async (_, thunkAPI) => {
    try {
      return await getMyInquiries();
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 2. [조회] 전체 문의 내역
export const fetchAllInquiries = createAsyncThunk(
  "inquiry/fetchAllInquiries",
  async (_, thunkAPI) => {
    try {
      const data = await getAllInquiries();
      return data.filter((item) => item.status !== "미응답");
    } catch {
      return thunkAPI.rejectWithValue(
        "전체 문의 목록을 불러오는 데 실패했습니다.",
      );
    }
  },
);

// 3. [삭제] 내 문의 삭제
export const deleteInquiryThunk = createAsyncThunk(
  "inquiry/deleteInquiryThunk",
  async (selectedId, thunkAPI) => {
    try {
      const result = await deleteMyInquiry(selectedId);
      if (result) {
        return selectedId;
      } else {
        return thunkAPI.rejectWithValue("삭제에 실패했습니다.");
      }
    } catch {
      return thunkAPI.rejectWithValue("오류가 발생했습니다.");
    }
  },
);

// 4. [조회] 문의 단건 상세 조회
export const fetchInquiryDetail = createAsyncThunk(
  "inquiry/fetchInquiryDetail",
  async (questionBoardId, thunkAPI) => {
    try {
      return await getInquiryDetail(questionBoardId);
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 5. [조회] 재질문 목록 조회
export const fetchReQuestions = createAsyncThunk(
  "inquiry/fetchReQuestions",
  async (questionBoardId, thunkAPI) => {
    try {
      return await getReQuestions(questionBoardId);
    } catch {
      return thunkAPI.rejectWithValue("재질문 목록을 불러오지 못했습니다.");
    }
  },
);

// 6. [등록] 재질문 등록
export const createReInquiryThunk = createAsyncThunk(
  "inquiry/createReInquiryThunk",
  async ({ questionBoardId, answerId, formData }, thunkAPI) => {
    try {
      await submitReInquiry({ answerId, formData });
      thunkAPI.dispatch(fetchReQuestions(questionBoardId));
      return true;
    } catch {
      return thunkAPI.rejectWithValue("등록 중 오류가 발생했습니다.");
    }
  },
);

// 7. [조회] 문의 분야 카테고리 목록 조회
export const fetchInquiryCategories = createAsyncThunk(
  "inquiry/fetchInquiryCategories",
  async (_, thunkAPI) => {
    try {
      const data = await getInquiryCategories();
      const categories = data.result?.result ?? [];

      return [
        { value: "", name: "문의 분야를 선택해주세요" },
        ...categories.map((cat) => ({
          value: cat.envVarId,
          name: cat.envVarName,
        })),
      ];
    } catch {
      return thunkAPI.rejectWithValue("분야 목록을 불러오는 데 실패했습니다.");
    }
  },
);

// 8. [등록] 신규 문의사항 등록 (FormData 전송)
export const createInquiryThunk = createAsyncThunk(
  "inquiry/createInquiryThunk",
  async (formData, thunkAPI) => {
    try {
      return await createInquiry(formData);
    } catch {
      return thunkAPI.rejectWithValue("문의 등록에 실패했습니다.");
    }
  },
);

// 9. [수정] 문의사항 수정 제출 (FormData 전송) [추가]
export const updateInquiryThunk = createAsyncThunk(
  "inquiry/updateInquiryThunk",
  async ({ questionBoardId, formData }, thunkAPI) => {
    try {
      return await updateInquiryDetail({ questionBoardId, formData });
    } catch {
      return thunkAPI.rejectWithValue("문의를 수정하는 데 실패했습니다.");
    }
  },
);

const initialState = {
  inquiries: [],
  allInquiries: [],
  currentInquiry: null,
  reQuestions: [],
  categories: [],
  currentPage: 1,
  allCurrentPage: 1,
  itemPerPage: 10,
  loading: true,
  error: null,
};

const inquirySlice = createSlice({
  name: "inquiry",
  initialState,
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setAllCurrentPage(state, action) {
      state.allCurrentPage = action.payload;
    },
    resetPage() {
      return initialState;
    },
    clearCurrentInquiry(state) {
      state.currentInquiry = null;
      state.reQuestions = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // 내 문의 내역 조회 상태 관리
      .addCase(fetchMyInquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyInquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.inquiries = action.payload;
      })
      .addCase(fetchMyInquiries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 전체 문의 내역 조회 상태 관리
      .addCase(fetchAllInquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllInquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.allInquiries = action.payload;
      })
      .addCase(fetchAllInquiries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 문의 단건 상세 조회
      .addCase(fetchInquiryDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInquiryDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.currentInquiry = action.payload;
      })
      .addCase(fetchInquiryDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 재질문 목록 조회
      .addCase(fetchReQuestions.fulfilled, (state, action) => {
        state.reQuestions = action.payload ?? [];
      })

      // 문의 분야 카테고리 목록 조회
      .addCase(fetchInquiryCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })

      // 내 문의 삭제 및 등록 상태 예외 처리
      .addCase(deleteInquiryThunk.fulfilled, (state, action) => {
        const targetId = action.payload;
        state.inquiries = state.inquiries.filter(
          (item) => item.questionBoardId !== targetId,
        );
      })
      .addCase(deleteInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      .addCase(createReInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      // 신규 문의 등록 에러 핸들링
      .addCase(createInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      // 문의 수정 에러 핸들링 [추가]
      .addCase(updateInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      });
  },
});

export const {
  setCurrentPage,
  setAllCurrentPage,
  resetPage,
  clearCurrentInquiry,
} = inquirySlice.actions;

export default inquirySlice.reducer;
