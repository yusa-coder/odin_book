import { useState, useCallback, useRef } from 'react';
import { messageService } from '../services/message.service';

export const useMessages = () => {
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msgLoading, setMsgLoading] = useState(false);
  const activeConvIdRef = useRef(null);

  const fetchConversations = useCallback(async () => {
    setLoading(true);
    try {
      const data = await messageService.getConversations();
      setConversations(data);
    } catch (_) {}
    finally { setLoading(false); }
  }, []);

  const loadMessages = useCallback(async (conversationId) => {
    setMsgLoading(true);
    try {
      const data = await messageService.getMessages(conversationId);
      const unique = data.filter(
        (msg, idx, arr) => arr.findIndex(m => m.id === msg.id) === idx
      );
      setMessages(unique);
    } catch (_) {}
    finally { setMsgLoading(false); }
  }, []);

  const openConversation = async (userId) => {
    try {
      const conv = await messageService.openConversation(userId);
      setActiveConversation(conv);
      activeConvIdRef.current = conv.id;
      setConversations(prev => {
        const exists = prev.find(c => c.id === conv.id);
        if (exists) return prev;
        return [conv, ...prev];
      });
      await loadMessages(conv.id);
      return conv;
    } catch (err) {
      console.error('openConversation error:', err);
    }
  };

  const selectConversation = async (conv) => {
    setActiveConversation(conv);
    activeConvIdRef.current = conv.id;
    await loadMessages(conv.id);
  };

  const sendMessage = async (conversationId, content, imageUrl = null) => {
    const msg = await messageService.sendMessage(conversationId, {
      content,
      imageUrl,
    });
    setConversations(prev =>
      prev.map(c =>
        c.id === conversationId
          ? { ...c, lastMessage: msg, updatedAt: msg.createdAt }
          : c
      ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    );
    await loadMessages(conversationId);
    return msg;
  };

  const deleteMessage = async (conversationId, messageId) => {
    await messageService.deleteMessage(conversationId, messageId);
    setMessages(prev => prev.filter(m => m.id !== messageId));
  };

  const clearConversation = async (conversationId) => {
    await messageService.clearConversation(conversationId);
    setMessages([]);
    setConversations(prev =>
      prev.map(c => c.id === conversationId ? { ...c, lastMessage: null } : c)
    );
  };

  const deleteConversation = async (conversationId) => {
    await messageService.deleteConversation(conversationId);
    setConversations(prev => prev.filter(c => c.id !== conversationId));
    if (activeConvIdRef.current === conversationId) {
      setActiveConversation(null);
      activeConvIdRef.current = null;
      setMessages([]);
    }
  };

  const pollMessages = useCallback(async () => {
    const convId = activeConvIdRef.current;
    if (!convId) return;
    try {
      const data = await messageService.getMessages(convId);
      const unique = data.filter(
        (msg, idx, arr) => arr.findIndex(m => m.id === msg.id) === idx
      );
      setMessages(unique);
    } catch (_) {}
  }, []);

  return {
    conversations,
    messages,
    activeConversation,
    loading,
    msgLoading,
    fetchConversations,
    openConversation,
    selectConversation,
    sendMessage,
    deleteMessage,
    clearConversation,
    deleteConversation,
    pollMessages,
  };
};