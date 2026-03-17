import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ChatPage } from './pages/ChatPage';

const router = createBrowserRouter(
  [
    { path: '/', element: <ChatPage /> },
  ],
  {
    future: { v7_startTransition: true, v7_relativeSplatPath: true },
  }
);

export default function App() {
  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#1e1e28', color: '#f1f1f5' } }} />
      <RouterProvider router={router} />
    </>
  );
}
