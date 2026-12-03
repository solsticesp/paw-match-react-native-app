import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { UserContext } from './contexts/user/UserContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import UserProvider from './contexts/user/UserProvider';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />

      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <UserProvider>
            <UserContext.Consumer>
              {({ isAuthenticated }) => (
                <RootNavigator isAuthenticated={isAuthenticated} />
              )}
            </UserContext.Consumer>
          </UserProvider>
        </NavigationContainer>
      </GestureHandlerRootView>
    </>
  );
}

