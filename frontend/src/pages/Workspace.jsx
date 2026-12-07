import React, { useState, useEffect } from 'react';
import socket from '../lib/socket';
import {
  getWorkspaceActivities,
  postWorkspaceActivity,
  getWorkspaceMessages,
  sendWorkspaceMessage,
} from '../services/ProjectApi';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

const WORKSPACE_PROJECT_ID = 'general';

function Workspace() {
  const [activities, setActivities] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const loadWorkspaceData = async () => {
      try {
        const [actData, msgData] = await Promise.all([
          getWorkspaceActivities(WORKSPACE_PROJECT_ID),
          getWorkspaceMessages(WORKSPACE_PROJECT_ID),
        ]);
        setActivities(actData);
        setMessages(msgData);
      } catch (error) {
        console.error('Error loading workspace data:', error);
      }
    };

    loadWorkspaceData();

    socket.connect();
    socket.emit('joinRoom', WORKSPACE_PROJECT_ID);

    socket.on('newActivity', (activity) => {
      setActivities((prev) => [...prev, activity]);
    });

    socket.on('newMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('notification', (notif) => {
      setNotification(notif.text || 'New message received');
      setTimeout(() => setNotification(''), 4000);
    });

    return () => {
      socket.off('newActivity');
      socket.off('newMessage');
      socket.off('notification');
      socket.disconnect();
    };
  }, []);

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
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Live Workspace
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Real-time workspace activity feed and notification chat.
        </p>
      </div>

      {notification && (
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-sm font-medium">
          {notification}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Feed Section */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3 border-b border-gray-100 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Activity Feed</CardTitle>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleLogSampleActivity('Project status was updated.')}
            >
              + Log Activity
            </Button>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-80 overflow-y-auto space-y-3">
              {activities.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">
                  No workspace activities yet.
                </p>
              ) : (
                activities.map((act) => (
                  <div
                    key={act._id}
                    className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-sm"
                  >
                    <p className="font-medium text-gray-900">{act.message}</p>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>By: {act.userName}</span>
                      <span>{new Date(act.createdAt).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Chat Messages Section */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3 border-b border-gray-100">
            <CardTitle className="text-base font-semibold">
              Workspace Notification Chat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="h-72 overflow-y-auto space-y-3 p-2 bg-gray-50 rounded-lg border border-gray-100">
              {messages.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">
                  No messages yet. Start the conversation!
                </p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg._id}
                    className="p-3 rounded-lg bg-white border border-gray-200 text-sm"
                  >
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span className="font-semibold text-blue-600">{msg.senderName}</span>
                      <span>{new Date(msg.createdAt).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-gray-800">{msg.content}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                type="text"
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
              />
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                Send
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Workspace;
