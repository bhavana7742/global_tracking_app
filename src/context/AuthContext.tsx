/**
 * AuthContext - thin compatibility shim over Redux auth state.
 * Kept for any legacy code; prefer using useAppSelector/useAppDispatch directly.
 */
import React, {createContext, useContext} from 'react';
import {User} from '../types/user';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {signIn as reduxSignIn, signOut as reduxSignOut} from '../store/slices/authSlice';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (username: string, password: string, rememberMe: boolean) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);
  const isLoading = useAppSelector(s => s.auth.isLoading);

  const handleSignIn = async (
    username: string,
    password: string,
    rememberMe: boolean,
  ) => {
    await dispatch(reduxSignIn({username, password, rememberMe}));
  };

  const handleSignOut = async () => {
    await dispatch(reduxSignOut());
  };

  return (
    <AuthContext.Provider
      value={{user, isLoading, signIn: handleSignIn, signOut: handleSignOut}}>
      {children}
    </AuthContext.Provider>
  );
};
