import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {User} from '../../types/user';
import {authService} from '../../services/authService';
import {storageService} from '../../services/storageService';
import {AppConstants} from '../../constants/appConstants';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: true,
  error: null,
};

export const initializeAuth = createAsyncThunk('auth/initialize', async () => {
  const token = await storageService.getItem(AppConstants.STORAGE_KEYS.AUTH_TOKEN);
  const storedUser = await storageService.getObject<User>(AppConstants.STORAGE_KEYS.USER_DATA);
  const refreshToken = await storageService.getItem(AppConstants.STORAGE_KEYS.REFRESH_TOKEN);
  if (token && storedUser) {
    return {user: storedUser, accessToken: token, refreshToken: refreshToken ?? null};
  }
  return null;
});

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (
    {
      username,
      password,
      rememberMe,
    }: {username: string; password: string; rememberMe: boolean},
    {rejectWithValue},
  ) => {
    try {
      const response = await authService.login(username, password);
      const {accessToken, refreshToken, user} = response.data;

      // Normalise user shape (keep token field for backward compat)
      const normalizedUser: User = {
        ...user,
        token: accessToken,
      };

      await storageService.setItem(AppConstants.STORAGE_KEYS.AUTH_TOKEN, accessToken);
      await storageService.setItem(AppConstants.STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
      await storageService.setObject(AppConstants.STORAGE_KEYS.USER_DATA, normalizedUser);

      if (rememberMe) {
        await storageService.setItem(AppConstants.STORAGE_KEYS.REMEMBER_ME, 'true');
        await storageService.setItem(AppConstants.STORAGE_KEYS.USERNAME, username);
      } else {
        await storageService.removeItem(AppConstants.STORAGE_KEYS.REMEMBER_ME);
        await storageService.removeItem(AppConstants.STORAGE_KEYS.USERNAME);
      }

      return {user: normalizedUser, accessToken, refreshToken};
    } catch (err: any) {
      return rejectWithValue(err.message || 'Login failed');
    }
  },
);

export const signOut = createAsyncThunk('auth/signOut', async (_, {getState}) => {
  const state = getState() as {auth: AuthState};
  const refreshToken = state.auth.refreshToken;
  if (refreshToken) {
    await authService.logout(refreshToken);
  }
  await storageService.removeItem(AppConstants.STORAGE_KEYS.USER_DATA);
  await storageService.removeItem(AppConstants.STORAGE_KEYS.AUTH_TOKEN);
  await storageService.removeItem(AppConstants.STORAGE_KEYS.REFRESH_TOKEN);
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null;
    },
    forceSignOut: state => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(initializeAuth.pending, state => {
        state.isLoading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.refreshToken = action.payload.refreshToken;
        }
        state.isLoading = false;
      })
      .addCase(initializeAuth.rejected, state => {
        state.isLoading = false;
      });

    builder
      .addCase(signIn.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isLoading = false;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Login failed';
      });

    builder.addCase(signOut.fulfilled, state => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
    });
  },
});

export const {clearError, forceSignOut} = authSlice.actions;
export default authSlice.reducer;
