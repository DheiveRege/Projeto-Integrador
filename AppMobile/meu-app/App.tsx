import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MobileStack from './navigation/MobileStack';
import Login from './screens/Login';
import Home from './screens/Home';
import Profile from './screens/Profile';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <MobileStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}