import { combineReducers, configureStore } from "@reduxjs/toolkit"
import AuthSlice from './Slices/AuthSlice'
import LoaderSlice from './Slices/LoaderSlice'
import SettingsSlice from './Slices/SettingsSlice'
import { persistReducer, persistStore } from 'redux-persist';
import AsyncStorage from "@react-native-async-storage/async-storage";


const rootReducer = combineReducers({
    AuthSlice,
    LoaderSlice,
    SettingsSlice
});

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['AuthSlice','SettingsSlice']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AuthDispatch = typeof store.dispatch;

export const persisterStore = persistStore(store)
export default store;