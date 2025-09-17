import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

export const useSocket = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io(SOCKET_URL, {
      transports: ['websocket'],
      upgrade: false,
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('✅ Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });

    // Cleanup on unmount
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, []);

  const joinProject = (projectId) => {
    if (socketRef.current) {
      socketRef.current.emit('join-project', projectId);
    }
  };

  const emitTaskUpdate = (data) => {
    if (socketRef.current) {
      socketRef.current.emit('task-updated', data);
    }
  };

  const emitNewComment = (data) => {
    if (socketRef.current) {
      socketRef.current.emit('new-comment', data);
    }
  };

  const emitTyping = (data) => {
    if (socketRef.current) {
      socketRef.current.emit('typing', data);
    }
  };

  const onTaskUpdated = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('task-updated', callback);
    }
  };

  const onNewComment = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('new-comment', callback);
    }
  };

  const onUserTyping = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('user-typing', callback);
    }
  };

  const onProjectCreated = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('project-created', callback);
    }
  };

  const onProjectUpdated = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('project-updated', callback);
    }
  };

  const onMemberAdded = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('member-added', callback);
    }
  };

  const offAllListeners = () => {
    if (socketRef.current) {
      socketRef.current.off();
    }
  };

  return {
    socket: socketRef.current,
    joinProject,
    emitTaskUpdate,
    emitNewComment,
    emitTyping,
    onTaskUpdated,
    onNewComment,
    onUserTyping,
    onProjectCreated,
    onProjectUpdated,
    onMemberAdded,
    offAllListeners,
  };
};

export default useSocket;