import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, Button, Alert } from 'react-native';
import { ConversationList, ZIMKit } from '@zegocloud/zimkit-rn';

export default function HomePage() {
  const navigation = useNavigation();

  const goToMessageListPage = (props) => {
    console.log('Navigating to MessageListPage with:', props); // Debug params
    navigation.navigate('MessageListPage', {
      ...props,
      appBarActions: [
        {
          icon: 'goBack',
          onPressed: () => navigation.goBack(),
        },
      ],
    });
  };

  const onPressed = (props) => {
    goToMessageListPage(props);
  };

  const createGroupChat = () => {
    const groupName = 'test group';
    const userIDs = ['user2']; // Add valid userID(s) here; ensure 'user2' exists
    const groupID = `group_${Date.now()}`; // Unique groupID
    ZIMKit.createGroup(groupName, userIDs, { groupID })
      .then((data) => {
        console.log('createGroup result:', data);
        if (!data.code) {
          const { groupInfo } = data;
          const { baseInfo } = groupInfo;
          goToMessageListPage({
            conversationID: baseInfo.groupID,
            conversationName: baseInfo.groupName,
            conversationType: 2, // Group
          });
        } else {
          console.error('createGroup failed:', data);
          Alert.alert('Error', `Failed to create group: ${data.message || data.code}`);
        }
      })
      .catch((error) => {
        console.error('createGroup error:', error);
        Alert.alert('Error', 'Failed to create group: ' + (error.message || error));
      });
  };

  const createSingleChat = () => {
    const userID = 'user2'; // Ensure this user exists in ZEGOCLOUD
    console.log('Starting single chat with:', userID);
    goToMessageListPage({
      conversationID: userID,
      conversationName: userID,
      conversationType: 0, // One-on-one
    });
  };

  const joinGroupChat = () => {
    const groupID = `group1`; // Ensure this group exists
    ZIMKit.joinGroup(groupID)
      .then((data) => {
        console.log('joinGroup result:', data);
        if (!data.code) {
          goToMessageListPage({
            conversationID: data.groupInfo.baseInfo.groupID,
            conversationName: data.groupInfo.baseInfo.groupName,
            conversationType: 2, // Group
          });
        } else {
          console.error('joinGroup failed:', data);
          Alert.alert('Error', `Failed to join group: ${data.message || data.code}`);
        }
      })
      .catch((error) => {
        console.error('joinGroup error:', error);
        Alert.alert('Error', 'Failed to join group: ' + (error.message || error));
      });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ConversationList
        onPressed={onPressed}
        style={{ width: '100%', height: 200 }}
        onError={(error) => {
          console.error('ConversationList error:', error);
          Alert.alert('Error', 'Failed to load conversations: ' + (error.message || error));
        }}
      />
      <Button title="Create Group Chat" onPress={createGroupChat} />
      <Button title="Create Single Chat" onPress={createSingleChat} />
      <Button title="Join Group Chat" onPress={joinGroupChat} />
    </SafeAreaView>
  );
}