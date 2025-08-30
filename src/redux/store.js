import { configureStore } from '@reduxjs/toolkit';
import settingsReducer from './slices/exampleSlice';

const store = configureStore({
  reducer: {
    settings: settingsReducer,
  },
});

export default store;
