import { io } from 'socket.io-client';

const socketUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

const socket = io(socketUrl, {
  withCredentials: true,
  autoConnect: false,
});

export default socket;
