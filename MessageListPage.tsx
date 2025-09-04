import React from 'react';
import { StyleSheet, View, Text, Pressable, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MessageList } from '@zegocloud/zimkit-rn';

const MessageListPage = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Extract and validate params
  const { conversationID, conversationType, conversationName, appBarActions } = route.params || {};

  console.log('MessageListPage params:', { conversationID, conversationType, conversationName });

  // Validate params
  if (!conversationID || conversationType === undefined) {
    console.error('Invalid params for MessageList:', { conversationID, conversationType });
    Alert.alert('Error', 'Invalid chat parameters. Please try again.');
    return (
      <View style={styles.container}>
        <Text>Invalid chat parameters</Text>
      </View>
    );
  }

  // Handle back button press
  const handleBackPress = () => {
    if (appBarActions && appBarActions[0]?.onPressed) {
      appBarActions[0].onPressed();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      {/* Custom App Bar */}
      <View style={styles.appBar}>
        <Pressable onPress={handleBackPress} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>{conversationName || 'Chat'}</Text>
      </View>

      {/* ZIMKit MessageList Component */}
      <MessageList
        conversationID={conversationID}
        conversationType={conversationType}
        style={styles.messageList}
        onError={(error) => {
          console.error('MessageList error:', error);
          Alert.alert('Error', 'Failed to load messages: ' + (error.message || error));
        }}
        // Optional: Customize avatar behavior (if supported by ZIMKit)
        userInfo={{
          userID: conversationID, // Match with the conversationID for avatar
          userName: conversationName,
          // Add avatarUrl if you have one (e.g., 'https://example.com/avatar.jpg')
        }}
      />
    </View>
  );
};

export default MessageListPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#4A90E2',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    flex: 1,
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  messageList: {
    flex: 1,
    width: '100%',
  },
});