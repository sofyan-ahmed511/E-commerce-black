import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Language, Page } from '../types';

interface UiState {
  theme: 'dark' | 'light';
  language: Language;
  currentPage: Page;
  searchQuery: string;
}

const initialState: UiState = {
  theme: 'dark',
  language: 'en',
  currentPage: Page.HOME,
  searchQuery: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<Page>) => {
      state.currentPage = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    }
  },
});

export const { toggleTheme, setLanguage, setCurrentPage, setSearchQuery } = uiSlice.actions;
export default uiSlice.reducer;