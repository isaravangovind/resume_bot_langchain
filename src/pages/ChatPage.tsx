import React from 'react';
import AppShell from '@/components/layout/AppShell';
import Sidebar from '@/components/layout/Sidebar';
import ChatMain from '@/components/chat/ChatMain';

export function ChatPage() {
  return (
    <AppShell>
      <Sidebar />
      <ChatMain />
    </AppShell>
  );
}

export default ChatPage;
