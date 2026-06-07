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
  updateInquiryDetail,
  getAllInquiriesForManager,
  getManagerInquiryDetail,
  submitAnswerApi,
  getFaqs,
} from "../../api/inquiryfetch";

// 1. 내 문의 내역 (pageNo 받아서 백엔드에 전달)
export const fetchMyInquiries = createAsyncThunk(
  "inquiry/fetchMyInquiries",
  async (pageNo = 1, thunkAPI) => {
    try {
      return await getMyInquiries(pageNo);
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 2. 전체 문의 내역 (pageNo 받아서 백엔드에 전달)
export const fetchAllInquiries = createAsyncThunk(
  "inquiry/fetchAllInquiries",
  async (pageNo = 1, thunkAPI) => {
    try {
      const data = await getAllInquiries(pageNo);
      return {
        result: data.result, // ← 미응답 필터 제거
        count: data.count,
      };
    } catch {
      return thunkAPI.rejectWithValue(
        "전체 문의 목록을 불러오는 데 실패했습니다.",
      );
    }
  },
);

// 3. 내 문의 삭제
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

// 4. 문의 단건 상세 조회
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

// 5. 재질문 목록 조회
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

// 6. 재질문 등록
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

// 7. 문의 분야 카테고리 목록 조회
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

// 8. 신규 문의사항 등록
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

// 9. 문의사항 수정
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

// 10. 관리자 전체 문의 조회
export const fetchAllInquiriesForManager = createAsyncThunk(
  "inquiry/fetchAllInquiriesForManager",
  async (
    {
      pageNo = 1,
      status = "",
      envVarId = "",
      title = "",
      memberName = "",
    } = {},
    thunkAPI,
  ) => {
    try {
      const data = await getAllInquiriesForManager({
        pageNo,
        status,
        envVarId,
        title,
        memberName,
      });
      return {
        result: (data.result?.result ?? []).map((item, index) => ({
          ...item,
          rnum: index + 1,
        })),
        count: data.result?.count ?? 0,
      };
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 11. 관리자 문의 단건 조회
export const fetchManagerInquiryDetail = createAsyncThunk(
  "inquiry/fetchManagerInquiryDetail",
  async (questionBoardId, thunkAPI) => {
    try {
      const data = await getManagerInquiryDetail(questionBoardId);
      return data.result?.result ?? [];
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 12. 관리자 답변 등록
export const submitAnswerThunk = createAsyncThunk(
  "inquiry/submitAnswerThunk",
  async ({ questionBoardId, answerContent }, thunkAPI) => {
    try {
      const data = await submitAnswerApi({ questionBoardId, answerContent });
      if (!data.result) throw new Error(data.message || "답변 등록 실패");
      return true;
    } catch {
      return thunkAPI.rejectWithValue("답변 등록 실패");
    }
  },
);

// 13. FAQ 조회
export const fetchFaqs = createAsyncThunk(
  "inquiry/fetchFaqs",
  async (_, thunkAPI) => {
    try {
      const data = await getFaqs();
      return data.result?.result ?? [];
    } catch {
      return thunkAPI.rejectWithValue("FAQ 목록을 불러오는 데 실패했습니다.");
    }
  },
);

const initialState = {
  inquiries: [],
  myTotalCount: 0, // ← 추가: 내 문의 전체 개수
  allInquiries: [],
  allTotalCount: 0, // ← 추가: 전체 문의 전체 개수
  managerInquiries: [],
  managerTotalCount: 0,
  currentInquiry: null,
  reQuestions: [],
  categories: [],
  managerInquiryDetail: [],
  faqs: [],
  allCurrentPage: 1,
  managerCurrentPage: 1,
  itemPerPage: 10,
  loading: true,
  error: null,
};

const inquirySlice = createSlice({
  name: "inquiry",
  initialState,
  reducers: {
    setAllCurrentPage(state, action) {
      state.allCurrentPage = action.payload;
    },
    setManagerCurrentPage(state, action) {
      state.managerCurrentPage = action.payload;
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
      // 내 문의 내역 조회
      .addCase(fetchMyInquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyInquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.inquiries = action.payload.result;
        state.myTotalCount = action.payload.count;
      })
      .addCase(fetchMyInquiries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 전체 문의 내역 조회
      .addCase(fetchAllInquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllInquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.allInquiries = action.payload.result;
        state.allTotalCount = action.payload.count;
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

      // 내 문의 삭제 (optimistic: 로컬에서 바로 제거)
      .addCase(deleteInquiryThunk.fulfilled, (state, action) => {
        const targetId = action.payload;
        state.inquiries = state.inquiries.filter(
          (item) => item.questionBoardId !== targetId,
        );
        state.myTotalCount = Math.max(0, state.myTotalCount - 1);
      })
      .addCase(deleteInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      .addCase(createReInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      .addCase(createInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })
      .addCase(updateInquiryThunk.rejected, (state, action) => {
        alert(action.payload);
      })

      // 관리자 전체 문의 조회
      .addCase(fetchAllInquiriesForManager.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllInquiriesForManager.fulfilled, (state, action) => {
        state.loading = false;
        state.managerInquiries = action.payload.result;
        state.managerTotalCount = action.payload.count;
      })
      .addCase(fetchAllInquiriesForManager.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 관리자 문의 단건 조회
      .addCase(fetchManagerInquiryDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchManagerInquiryDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.managerInquiryDetail = action.payload;
      })
      .addCase(fetchManagerInquiryDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.faqs = action.payload;
      });
  },
});

export const {
  setAllCurrentPage,
  setManagerCurrentPage,
  resetPage,
  clearCurrentInquiry,
} = inquirySlice.actions;
export default inquirySlice.reducer;
