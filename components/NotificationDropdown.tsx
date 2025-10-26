'use client';

import { useState } from 'react';
import { Bell, Check, AlertCircle, CheckCircle, MessageCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'alert' | 'check-in' | 'message';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Nova Descompensação Detectada',
    message: 'Dona Maria da Silva apresentou sinais de risco alto',
    time: 'há 5 min',
    read: false,
  },
  {
    id: '2',
    type: 'check-in',
    title: 'Check-in Automático',
    message: 'João Pereira completou check-in diário',
    time: 'há 12 min',
    read: false,
  },
  {
    id: '3',
    type: 'message',
    title: 'Nova Pergunta',
    message: 'Carmen Oliveira: "Posso fazer exercícios hoje?"',
    time: 'há 23 min',
    read: true,
  },
  {
    id: '4',
    type: 'check-in',
    title: 'Check-in Automático',
    message: 'Roberto Santos completou check-in diário',
    time: 'há 1h',
    read: true,
  },
];

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const iconClass = (type: string) => {
    switch(type) {
      case 'alert': return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'check-in': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'message': return <MessageCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const bgColor = (type: string) => {
    switch(type) {
      case 'alert': return 'bg-red-500/5';
      case 'check-in': return 'bg-green-500/5';
      case 'message': return 'bg-cyan-500/5';
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-12 h-12 rounded-2xl bg-slate-900/50 hover:bg-slate-900 flex items-center justify-center transition-all duration-200 backdrop-blur-sm border-2 border-cyan-500/30 hover:border-cyan-500/50 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/20 group"
      >
        <Bell className="w-5 h-5 text-cyan-400 group-hover:animate-bounce" />
        {unreadCount > 0 && (
          <>
            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-ping border-2 border-slate-950"></span>
            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-950"></span>
          </>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 top-14 w-80 bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl shadow-2xl border-2 border-cyan-500/30 backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2">
            <div className="p-4 border-b-2 border-slate-800">
              <h3 className="font-black text-lg text-white">Notificações</h3>
              {unreadCount > 0 && (
                <p className="text-sm text-cyan-400 font-bold">{unreadCount} não lidas</p>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-slate-800 hover:bg-slate-800/50 transition-colors ${
                    !notification.read ? 'bg-cyan-500/10' : ''
                  } ${bgColor(notification.type)}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {iconClass(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-white mb-1">
                        {notification.title}
                      </p>
                      <p className="text-xs text-slate-400 mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">{notification.time}</span>
                        {!notification.read && (
                          <Check className="w-4 h-4 text-cyan-400" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t-2 border-slate-800 bg-slate-900/50">
              <button className="w-full text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors">
                Ver todas as notificações
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

