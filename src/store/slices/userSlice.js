import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    isAuthenticated: !!localStorage.getItem("accessToken"), // 로그인 여부
    userInfo: null, // 로그인한 사용자 정보 (예: { id, name, email, role })
    status: "idle", // 'loading' | 'succeeded' | 'failed'
  },
  reducers: {
    // 로그인 성공 시 호출
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.userInfo = action.payload;
      console.log("로그인 성공 - userSlice:", state.userInfo);
    },
    // 로그아웃 시 호출
    logout: (state) => {
      state.isAuthenticated = false;
      state.userInfo = null;
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
