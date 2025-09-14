import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserData } from '../../interfaces/data.interfaces';

interface UserState {
  user: UserData | null;
  isAuthenticated: boolean;
  currentView :string;
}

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
  currentView:"landing"
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.currentView="landing"
    },
    setUser(state, action: PayloadAction<UserData | null>) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    setCurrentView(state,action:PayloadAction<string | "">){
      state.currentView = action.payload;
    }
  }
});

export const { logout, setUser ,setCurrentView} = userSlice.actions;
export default userSlice.reducer;
