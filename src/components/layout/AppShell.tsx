import React from 'react';

export function AppShell({ children }: { children: React.ReactNode }) {
  return <div className="h-screen w-screen flex bg-bg-base text-text-primary">{children}</div>;
}

export default AppShell;
