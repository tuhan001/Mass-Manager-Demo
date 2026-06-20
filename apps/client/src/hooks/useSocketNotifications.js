import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
import { getAccessToken } from '../lib/storage.js';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export function useSocketNotifications(enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const socket = io(SOCKET_URL, {
      autoConnect: true,
      transports: ['websocket'],
      auth: {
        token: getAccessToken()
      }
    });

    socket.on('notification:new', (notification) => {
      toast(notification.title || 'New notification', {
        icon: notification.type === 'payment' ? '৳' : '•'
      });
    });

    socket.on('payment:status', (payload) => {
      toast.success(payload.message || 'Payment status updated');
    });

    return () => socket.disconnect();
  }, [enabled]);
}
