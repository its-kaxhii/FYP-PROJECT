// services/api.js - FINAL UPDATED VERSION
import axios from "axios";

// ====================== CONFIGURATION ======================
// ✅ Correct IP as provided
const BASE_IP = "10.10.50.213";
const BASE_URL = `http://${BASE_IP}:8000/api`;

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000, // 60 seconds for AI
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Logging
api.interceptors.request.use(
  (config) => {
    console.log(
      `📤 API Request: ${config.method?.toUpperCase()} ${config.url}`,
    );
    return config;
  },
  (error) => {
    console.error("📤 Request Error:", error);
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    const errorMsg = error.response?.data?.error || error.message;
    console.error("📥 Response Error:", error.response?.status, errorMsg);
    return Promise.reject(error);
  },
);

// ====================== API SERVICE ======================
export const apiService = {
  /**
   * 1. Create new chat session
   */
  createChatSession: async (firebaseUid) => {
    try {
      const response = await api.post("/chat/session/create/", {
        firebase_uid: firebaseUid,
      });
      return response.data;
    } catch (error) {
      console.error("❌ Create Session Error:", error.message);
      throw error;
    }
  },

  /**
   * 2. Send message and get AI response
   */
  sendMessage: async (sessionId, messageText) => {
    try {
      const response = await api.post("/chat/query/", {
        session_id: sessionId,
        query: messageText,
      });

      const data = response.data;
      const botMessage = data.bot_message || {};

      return {
        advice: botMessage.message_text || "I've received your message.",
        possible_condition: botMessage.possible_condition || null,
        triage_level: botMessage.triage_level || "Info",
        status: "success",
      };
    } catch (error) {
      console.error("❌ Send Message Error:", error.message);
      throw error;
    }
  },

  /**
   * 3. Get all sessions
   */
  getAllSessions: async (firebaseUid) => {
    try {
      const response = await api.get(`/chat/sessions/${firebaseUid}/`);
      const sessionsData = response.data || [];

      return sessionsData.map((session) => ({
        id: session.id,
        title: session.title || "New Chat", // Fallback
        preview: "Tap to view history",
        timestamp: session.updated_at || new Date().toISOString(),
        messageCount: session.message_count || 0,
      }));
    } catch (error) {
      console.error("❌ Get Sessions Error:", error.message);
      return [];
    }
  },

  /**
   * 4. Get chat messages
   */
  getSessionMessages: async (sessionId) => {
    try {
      const response = await api.get(`/chat/messages/${sessionId}/`);
      const messages = response.data.messages || [];
      return messages;
    } catch (error) {
      console.error("❌ Get History Error:", error.message);
      return null;
    }
  },

  /**
   * 5. ✅ NEW: Update Session Title
   * Call this after the first message to rename "New Chat"
   */
  updateSessionTitle: async (sessionId, newTitle) => {
    try {
      // NOTE: Ensure your backend has this route: path('session/title/<str:session_id>/', ...)
      const response = await api.patch(`/chat/session/title/${sessionId}/`, {
        title: newTitle,
      });
      console.log("✅ Title updated:", newTitle);
      return response.data;
    } catch (error) {
      console.error("❌ Update Title Error:", error.message);
      // Fail silently allows the chat to continue even if rename fails
      return null;
    }
  },

  /**
   * 6. Delete a session
   */
  deleteSession: async (sessionId) => {
    try {
      const response = await api.delete(`/chat/session/delete/${sessionId}/`);
      return response.data;
    } catch (error) {
      console.error("❌ Delete Session Error:", error.message);
      throw error;
    }
  },
};

export default apiService;
