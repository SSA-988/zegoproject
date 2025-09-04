import {useEffect} from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import { ZIMKit, ConversationList } from '@zegocloud/zimkit-rn';


export default function LoginPage() {
    const navigation = useNavigation(); // Use the React Navigation for page routing.  
    const appConfig = {
        appID: 1287936960, // The AppID you get from ZEGOCLOUD Admin Console.
        appSign: '9c749e2abbc9cc0bb6c1252370a839b69a5c4902658e5577c47703819c8c2961', // The AppSign you get from ZEGOCLOUD Admin Console.
    };

    useEffect(() => {
        ZIMKit.init(appConfig.appID, appConfig.appSign)
        ZIMKit.connectUser({
            userID: 'user', // Your ID as a user.  
            userName: 'sujan anand' // Your name as a user.
        }, '')
        .then(() => {
            // Implement your event handling logic after logging in successfully. 
            // Navigate to the In-app Chat Kit page.
            navigation.navigate('HomePage');
        });
    }, []);

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Loading...</Text>
    </View>
  );
}
