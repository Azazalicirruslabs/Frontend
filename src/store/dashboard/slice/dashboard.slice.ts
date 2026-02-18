import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  analyzingData: null,
  evaluation_type: '',
};

const dashboardSlice = createSlice({
  name: 'dashboard-slice',
  initialState,
  reducers: {
    setAnalyzingData(state, action) {
      state.analyzingData = action.payload.anaLysisData;
      state.evaluation_type =
        action.payload.evaluation_type;
    },
    clearAnalyzingData(state) {
      state.analyzingData = null;
    },
  },
});

export const { setAnalyzingData, clearAnalyzingData } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
