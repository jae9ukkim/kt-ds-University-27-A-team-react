import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getFaqs,
  getInquiryCategories,
  toggleFaqDisclosureApi,
  deleteFaqApi,
  createFaq,
  addCategoryApi,
  deleteCategoryApi,
  getFaqDetail,
  updateFaqApi,
} from "../../api/inquiryfetch";

// 1. FAQ 목록 조회 (pageNo + envVarId 필터)
export const fetchFaqs = createAsyncThunk(
  "faq/fetchFaqs",
  async ({ pageNo = 1, envVarId = "" } = {}, thunkAPI) => {
    try {
      const [faqData, catData] = await Promise.all([
        getFaqs({ pageNo, envVarId }),
        getInquiryCategories(),
      ]);
      const categories = catData.result?.result ?? [];
      const list = (faqData.result?.result ?? []).map((item) => {
        const matchedCat = categories.find(
          (cat) => cat.envVarName === item.envVO?.envVarName,
        );
        return {
          ...item,
          envVO: {
            ...item.envVO,
            envVarId: matchedCat?.envVarId ?? item.envVO?.envVarId,
          },
        };
      });
      return {
        list,
        categories,
        count: faqData.result?.count ?? 0,
        pageNo,
      };
    } catch {
      return thunkAPI.rejectWithValue("데이터를 불러오는 데 실패했습니다.");
    }
  },
);

// 2. 카테고리 목록 조회
export const fetchCategories = createAsyncThunk(
  "faq/fetchCategories",
  async (_, thunkAPI) => {
    try {
      const data = await getInquiryCategories();
      return data.result?.result ?? [];
    } catch {
      return thunkAPI.rejectWithValue("카테고리 조회 실패");
    }
  },
);

// 3. FAQ 공개여부 변경
export const toggleFaqDisclosure = createAsyncThunk(
  "faq/toggleDisclosure",
  async (faqId, thunkAPI) => {
    try {
      const data = await toggleFaqDisclosureApi(faqId);
      if (!data.result) throw new Error("변경 실패");
      return faqId;
    } catch {
      return thunkAPI.rejectWithValue("공개여부 변경 실패");
    }
  },
);

// 4. FAQ 삭제
export const deleteFaq = createAsyncThunk(
  "faq/deleteFaq",
  async (faqId, thunkAPI) => {
    try {
      const data = await deleteFaqApi(faqId);
      if (!data.result) throw new Error("삭제 실패");
      return faqId;
    } catch {
      return thunkAPI.rejectWithValue("FAQ 삭제 실패");
    }
  },
);

// 5. FAQ 등록
export const createFaqThunk = createAsyncThunk(
  "faq/createFaqThunk",
  async (formData, thunkAPI) => {
    try {
      return await createFaq(formData);
    } catch {
      return thunkAPI.rejectWithValue("FAQ 등록 실패");
    }
  },
);

// 6. 카테고리 추가
export const addCategory = createAsyncThunk(
  "faq/addCategory",
  async (newCategory, thunkAPI) => {
    try {
      const data = await addCategoryApi(newCategory);
      if (!data.result) throw new Error("추가 실패");
      return newCategory;
    } catch {
      return thunkAPI.rejectWithValue("카테고리 추가 실패");
    }
  },
);

// 7. 카테고리 삭제
export const deleteCategory = createAsyncThunk(
  "faq/deleteCategory",
  async (envVarId, thunkAPI) => {
    try {
      const data = await deleteCategoryApi(envVarId);
      if (!data.result) throw new Error("삭제 실패");
      return envVarId;
    } catch {
      return thunkAPI.rejectWithValue("카테고리 삭제 실패");
    }
  },
);

// 8. FAQ 단건 조회
export const fetchFaqDetail = createAsyncThunk(
  "faq/fetchFaqDetail",
  async (id, thunkAPI) => {
    try {
      const data = await getFaqDetail(id);
      return data.result.result[0];
    } catch {
      return thunkAPI.rejectWithValue("FAQ 조회 실패");
    }
  },
);

// 9. FAQ 수정
export const updateFaqThunk = createAsyncThunk(
  "faq/updateFaqThunk",
  async ({ id, formData }, thunkAPI) => {
    try {
      const data = await updateFaqApi({ id, formData });
      if (!data.result) throw new Error("수정 실패");
      return data;
    } catch {
      return thunkAPI.rejectWithValue("FAQ 수정 실패");
    }
  },
);

const initialState = {
  faqList: [],
  faqTotalCount: 0, // ← 추가
  categoryOptions: [],
  currentFaq: null,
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
  extraReducers: (builder) => {
    builder
      .addCase(fetchFaqs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.loading = false;
        state.faqList = action.payload.list.map((item, index) => ({
          ...item,
          rnum: (action.payload.pageNo - 1) * 10 + index + 1,
        }));
        state.faqTotalCount = action.payload.count;
        state.categoryOptions = action.payload.categories;
      })
      .addCase(fetchFaqs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoryOptions = action.payload;
      })
      .addCase(toggleFaqDisclosure.fulfilled, (state, action) => {
        const faqId = action.payload;
        state.faqList = state.faqList.map((faq) =>
          faq.faqId === faqId
            ? {
                ...faq,
                disclosure: faq.disclosure === "비공개" ? "공개" : "비공개",
              }
            : faq,
        );
      })
      .addCase(deleteFaq.fulfilled, (state, action) => {
        state.faqList = state.faqList.filter(
          (item) => item.faqId !== action.payload,
        );
        state.faqTotalCount = Math.max(0, state.faqTotalCount - 1);
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.categoryOptions = [...state.categoryOptions, action.payload];
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categoryOptions = state.categoryOptions.filter(
          (cat) => String(cat.envVarId) !== String(action.payload),
        );
        if (state.selectedCategory === String(action.payload)) {
          state.selectedCategory = "";
        }
      })
      .addCase(fetchFaqDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFaqDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.currentFaq = action.payload;
      })
      .addCase(fetchFaqDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedCategory, setCurrentPage, resetFilters } =
  faqSlice.actions;
export default faqSlice.reducer;
