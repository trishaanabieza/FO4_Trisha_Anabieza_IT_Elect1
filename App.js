import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  const [message, setMessage] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [messages, setMessages] = useState([]);

  // Handle messenger send
  const sendMessenger = () => {
    if (message.trim() === "") return;
    const newMessage = { id: Date.now().toString(), text: message };
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
  };

  // Handle adding a comment
  const addComment = () => {
    if (comment.trim() === "") return;
    const newComment = { id: Date.now().toString(), text: comment };
    setComments((prev) => [...prev, newComment]);
    setComment("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Messenger Box */}
      <View style={styles.card}>
        {/* Show sent messages at the top */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.comment}>
              <Text>{item.text}</Text>
            </View>
          )}
        />

        {/* Input + Send button at the bottom */}
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Type your message..."
        />
        <TouchableOpacity style={styles.button} onPress={sendMessenger}>
          <Text style={styles.buttonText}>SEND</Text>
        </TouchableOpacity>
      </View>

      {/* News Feed Post */}
      <View style={styles.card}>
        <Text style={styles.title}>NewsFeed</Text>
        <Text style={styles.subtitle}>Breaking News</Text>
        <Text style={styles.content}>
          This is a sample news feed post. Add your comments below!
        </Text>

        {/* Existing Comments (at the top) */}
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.comment}>
              <Text>{item.text}</Text>
            </View>
          )}
        />

        {/* Add Comment Input */}
        <TextInput
          style={styles.input}
          value={comment}
          onChangeText={setComment}
          placeholder="Add a comment..."
        />
        <TouchableOpacity style={styles.button} onPress={addComment}>
          <Text style={styles.buttonText}>ADD COMMENT</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 40,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  content: {
    fontSize: 14,
    marginBottom: 10,
    color: "#333",
  },
  comment: {
    padding: 8,
    backgroundColor: "#f9f9f9",
    borderRadius: 6,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#eee",
  },
});