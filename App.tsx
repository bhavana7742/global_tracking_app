import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider, useDispatch} from 'react-redux';
import {store} from './src/store';
import {initializeAuth, signOut} from './src/store/slices/authSlice';
import {setUnauthorizedHandler} from './src/services/apiClient';
import AppNavigator from './src/navigation/AppNavigator';
import type {AppDispatch} from './src/store';

const AppInit: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(initializeAuth());

    // Register global 401 handler: auto sign-out when session expires
    setUnauthorizedHandler(() => {
      dispatch(signOut());
    });
  }, [dispatch]);

  return <AppNavigator />;
};

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppInit />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
