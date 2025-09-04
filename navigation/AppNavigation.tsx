import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomePage from '../HomePage';
import LoginPage from '../LoginPage';
import { MessageListPage } from '@zegocloud/zimkit-rn';

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <Stack.Navigator initialRouteName="LoginPage">
      <Stack.Screen
        name="LoginPage"
        component={LoginPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HomePage"
        component={HomePage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MessageListPage"
        component={MessageListPage}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
