import { useState, useCallback } from 'react';
import { INITIAL_CHATS, INITIAL_NOTIFICATIONS } from '../models/MessagingModel';

export function useMessagingController() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(INITIAL_CHATS[0].id);
  const [chatSearch, setChatSearch] = useState('');
  const [messageDraft, setMessageDraft] = useState('');
  const [inVideoCall, setInVideoCall] = useState(false);
  const [callMuted, setCallMuted] = useState(false);
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(chatSearch.trim().toLowerCase())
  );

  const sendMessage = useCallback(() => {
    const text = messageDraft.trim();
    if (!text) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      from: 'me',
      text,
      time: 'Just now',
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? { ...c, preview: text, time: 'Just now', messages: [...c.messages, newMsg] }
          : c
      )
    );
    setMessageDraft('');
  }, [messageDraft, activeChatId]);

  const acceptNotification = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, accepted: true } : n))
    );
  }, []);

  return {
    chats: filteredChats,
    activeChat,
    activeChatId,
    setActiveChatId,
    chatSearch,
    setChatSearch,
    messageDraft,
    setMessageDraft,
    sendMessage,
    inVideoCall,
    setInVideoCall,
    callMuted,
    toggleCallMuted: () => setCallMuted((p) => !p),
    mobileThreadOpen,
    setMobileThreadOpen,
    notifications,
    acceptNotification,
  };
}
