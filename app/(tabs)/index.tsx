import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useLocalSearchParams();
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{text: string, isUser: boolean}>>([]);

  const handleSend = () => {
    if (message.trim()) {
      setChatHistory([...chatHistory, { text: message, isUser: true }]);
      setMessage('');
      
      // Simulate AI response
      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          text: "I'm here to help with your car maintenance questions!", 
          isUser: false 
        }]);
      }, 1000);
    }
  };

  const handleLoginClick = () => {
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Vasu The Mech</Text>
          <Text style={styles.tagline}>Your Smart Maintenance Partner</Text>
        </View>
      </View>

      {/* Navigation Bar */}
      <View style={styles.menuBar}>
        <TouchableOpacity style={styles.menuButton} onPress={() => router.replace("/")}>
          <Text style={styles.menuItemActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton} onPress={handleLoginClick}>
          <Text style={styles.menuItem}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton} onPress={() => router.replace("/about")}>
          <Text style={styles.menuItem}>About</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Hello, {user || "Guest"}! </Text>
          <Text style={styles.subtitle}>How can I help with your car today?</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>🔧</Text>
            <Text style={styles.actionText}>Maintenance</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>📅</Text>
            <Text style={styles.actionText}>Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>💡</Text>
            <Text style={styles.actionText}>Tips</Text>
          </TouchableOpacity>
        </View>

        {/* Chat Interface */}
        <View style={styles.chatContainer}>
          <View style={styles.chatHeader}>
            <Text style={styles.chatTitle}>AI Assistant</Text>
            <View style={styles.onlineIndicator}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>
          
          <ScrollView style={styles.chatHistory} showsVerticalScrollIndicator={false}>
            {chatHistory.length === 0 ? (
              <View style={styles.emptyChat}>
                <Text style={styles.emptyChatText}>Start a conversation by asking a question!</Text>
                <Text style={styles.exampleText}>Try: "When should I change my oil?"</Text>
              </View>
            ) : (
              chatHistory.map((msg, index) => (
                <View 
                  key={index} 
                  style={[
                    styles.messageBubble,
                    msg.isUser ? styles.userMessage : styles.aiMessage
                  ]}
                >
                  <Text style={[
                    styles.messageText,
                    msg.isUser ? styles.userMessageText : styles.aiMessageText
                  ]}>
                    {msg.text}
                  </Text>
                </View>
              ))
            )}
          </ScrollView>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={message}
              onChangeText={setMessage}
              placeholder="Type your question..."
              placeholderTextColor="#999"
              onSubmitEditing={handleSend}
            />
            <TouchableOpacity 
              style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]} 
              onPress={handleSend}
              disabled={!message.trim()}
            >
              <Text style={styles.sendButtonText}>➤</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why Choose CarAssist?</Text>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🤖</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>AI-Powered Advice</Text>
              <Text style={styles.featureDescription}>Get instant answers to your car questions</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>⏰</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Maintenance Reminders</Text>
              <Text style={styles.featureDescription}>Never miss an important service</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>💰</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Cost Tracking</Text>
              <Text style={styles.featureDescription}>Monitor your vehicle expenses</Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        {!user && (
          <View style={styles.ctaSection}>
            <Text style={styles.ctaTitle}>Ready to get started?</Text>
            <TouchableOpacity style={styles.primaryButton} onPress={handleLoginClick}>
              <Text style={styles.primaryButtonText}>Sign In Now</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1e40af",
  },
  tagline: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
  menuBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  menuButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  menuItem: {
    color: "#6b7280",
    fontSize: 15,
    fontWeight: "500",
  },
  menuItemActive: {
    color: "#1e40af",
    fontSize: 15,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  welcomeSection: {
    marginTop: 30,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  actionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  chatContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  onlineIndicator: {
    flexDirection: "row",
    alignItems: "center",
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10b981",
    marginRight: 6,
  },
  onlineText: {
    fontSize: 12,
    color: "#6b7280",
  },
  chatHistory: {
    minHeight: 200,
    maxHeight: 300,
    padding: 16,
  },
  emptyChat: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyChatText: {
    fontSize: 15,
    color: "#6b7280",
    marginBottom: 8,
    textAlign: "center",
  },
  exampleText: {
    fontSize: 13,
    color: "#9ca3af",
    fontStyle: "italic",
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  userMessage: {
    backgroundColor: "#1e40af",
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    backgroundColor: "#f3f4f6",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  userMessageText: {
    color: "#fff",
  },
  aiMessageText: {
    color: "#111827",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    marginRight: 10,
    color: "#111827",
  },
  sendButton: {
    backgroundColor: "#1e40af",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#d1d5db",
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  featuresSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  featureIcon: {
    fontSize: 28,
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: "#6b7280",
  },
  ctaSection: {
    backgroundColor: "#1e40af",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 30,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  primaryButtonText: {
    color: "#1e40af",
    fontSize: 16,
    fontWeight: "700",
  },
});