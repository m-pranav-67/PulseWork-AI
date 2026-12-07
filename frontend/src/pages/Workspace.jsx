import React, { useState, useEffect, useRef } from 'react';
import { Send, Plus, Activity as ActivityIcon, MessageSquare, Bell } from 'lucide-react';
import socket from '../lib/socket';
import {
  getWorkspaceActivities,
  postWorkspaceActivity,
  getWorkspaceMessages,
  sendWorkspaceMessage,
} from '../services/ProjectApi';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Avatar } from '../components/ui/avatar';
import { Skeleton } from '../components/ui/skeleton';

const WORKSPACE_PROJECT_ID = 'general';

function Workspace({ user }) {
  const [activities, setActivities] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [notification, setNotification] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const loadWorkspaceData = async () => {
      try {
        const [actData, msgData] = await Promise.all([
          getWorkspaceActivities(WORKSPACE_PROJECT_ID),
          getWorkspaceMessages(WORKSPACE_PROJECT_ID),
        ]);
        setActivities(Array.isArray(actData) ? actData : []);
        setMessages(Array.isArray(msgData) ? msgData : []);
      } catch (error) {
        console.error('Error loading workspace data:', error);
      }
      setLoading(false);
    };

    loadWorkspaceData();

    socket.connect();
    socket.emit('joinRoom', WORKSPACE_PROJECT_ID);

    const onActivity = (activity) => {
      setActivities((prev) => [...prev, activity]);
    };

    const onMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    const onNotif = (notif) => {
      setNotification(notif.text || 'New message received');
      setTimeout(() => setNotification(''), 4000);
    };

    socket.on('newActivity', onActivity);
    socket.on('newMessage', onMessage);
    socket.on('notification', onNotif);

    return () => {
      socket.off('newActivity', onActivity);
      socket.off('newMessage', onMessage);
      socket.off('notification', onNotif);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    try {
      await sendWorkspaceMessage(WORKSPACE_PROJECT_ID, messageInput.trim());
      setMessageInput('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleLogSampleActivity = async (text) => {
    try {
      await postWorkspaceActivity(WORKSPACE_PROJECT_ID, text);
    } catch (error) {
      console.error('Error logging activity:', error);
    }
  };

  return (
    <div className="animate-fade-up space-y-6">
      <div className="border-b border-[#D8D2C5] pb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C66A47]">
          Collaboration
        </p>
        <h2 className="font-serif-display mt-1 text-3xl tracking-tight text-[#252820]">
          Live Workspace
        </h2>
        <p className="mt-1 text-sm text-[#8C887F]">
          Real-time project activity timeline and vendor-freelancer notification chat.
        </p>
      </div>

      {notification && (
        <div className="animate-fade-in flex items-center gap-2.5 rounded-lg border border-[#C66A47]/30 bg-[#C66A47]/10 px-4 py-3 text-sm font-medium text-[#252820]">
          <Bell className="h-4 w-4 text-[#C66A47]" />
          <span>{notification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Activity Feed Timeline */}
        <div className="rounded-xl border border-[#D8D2C5] bg-[#FAF8F3]">
          <div className="flex items-center justify-between border-b border-[#D8D2C5] px-5 py-4">
            <div className="flex items-center gap-2">
              <ActivityIcon className="h-4 w-4 text-[#526B56]" />
              <h3 className="font-serif-display text-lg text-[#252820]">
                Activity Timeline
              </h3>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleLogSampleActivity('Project status was updated.')}
            >
              <Plus className="h-3.5 w-3.5" />
              Log Activity
            </Button>
          </div>

          <div className="p-5">
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : activities.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#8C887F]">
                No workspace activities yet.
              </p>
            ) : (
              <div className="h-80 space-y-4 overflow-y-auto pr-2">
                {activities.map((act) => (
                  <div key={act._id} className="flex items-start gap-3">
                    <Avatar name={act.userName || 'User'} size="sm" />
                    <div className="min-w-0 flex-1 rounded-lg border border-[#D8D2C5] bg-[#F7F4ED] p-3">
                      <p className="text-sm font-medium text-[#252820]">{act.message}</p>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#8C887F]">
                        <span>{act.userName}</span>
                        <span>{new Date(act.createdAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Real-time Notification Chat */}
        <div className="flex flex-col rounded-xl border border-[#D8D2C5] bg-[#FAF8F3]">
          <div className="flex items-center justify-between border-b border-[#D8D2C5] px-5 py-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#526B56]" />
              <h3 className="font-serif-display text-lg text-[#252820]">
                Workspace Chat
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526B56]">
              <span className="h-2 w-2 rounded-full bg-[#526B56]" />
              Connected
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div className="h-72 space-y-3 overflow-y-auto rounded-lg border border-[#D8D2C5] bg-[#F7F4ED] p-3.5">
              {loading ? (
                <div className="space-y-3">
                  <Skeleton className="h-12 w-3/4" />
                  <Skeleton className="ml-auto h-12 w-3/4" />
                </div>
              ) : messages.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#8C887F]">
                  No messages yet. Start the conversation!
                </p>
              ) : (
                messages.map((msg) => {
                  const isOwn = user && msg.senderName === user.name;
                  return (
                    <div
                      key={msg._id}
                      className={`flex items-end gap-2 ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isOwn && <Avatar name={msg.senderName || 'U'} size="sm" />}
                      <div
                        className={`max-w-[75%] rounded-xl px-3.5 py-2.5 text-sm ${
                          isOwn
                            ? 'bg-[#526B56] text-[#F7F4ED]'
                            : 'border border-[#D8D2C5] bg-[#EAE4D8]/60 text-[#252820]'
                        }`}
                      >
                        {!isOwn && (
                          <p className="mb-0.5 text-[11px] font-semibold text-[#C66A47]">
                            {msg.senderName}
                          </p>
                        )}
                        <p>{msg.content}</p>
                        <p
                          className={`mt-1 text-[10px] ${
                            isOwn ? 'text-[#C6D0BC]' : 'text-[#8C887F]'
                          }`}
                        >
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="border-[#D8D2C5] bg-white focus-visible:border-[#526B56] focus-visible:ring-1 focus-visible:ring-[#526B56]"
              />
              <Button type="submit">
                <Send className="h-4 w-4" />
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Workspace;
