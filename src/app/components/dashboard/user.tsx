"use client";
import { useEffect, useState } from "react";

interface UserType {
    id: number;
    name: string;
    role: string;
    avatar?: string;
    lastSeen?: string;
    lastMessage?: string;
    unreadCount?: number;
    isOnline?: boolean;
}

interface UserProps {
    onSelectUser: (user: UserType) => void;
}

const User = ({ onSelectUser }: UserProps) => {
    const [currentTime, setCurrentTime] = useState(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(
                new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            );
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    const [users] = useState<UserType[]>([
        {
            id: 1,
            name: "Nasriddinov Ozodbek",
            role: "Full Stack Developer",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            lastMessage: "Yangi loyiha haqida fikrlarim bor",
            lastSeen: "2 minutes ago",
            unreadCount: 3,
            isOnline: true
        },
        {
            id: 2,
            name: "Sarvarbek Xudoyberdiyev",
            role: "Backend Developer",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            lastMessage: "API endpointlar tayyor",
            lastSeen: "5 minutes ago",
            unreadCount: 0,
            isOnline: true
        },
        {
            id: 3,
            name: "Gulnoza Aliyeva",
            role: "UI/UX Designer",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            lastMessage: "Dizayn prototipi tayyor",
            lastSeen: "1 hour ago",
            unreadCount: 1,
            isOnline: false
        },
        {
            id: 4,
            name: "Temur Mahmudov",
            role: "Frontend Developer",
            avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            lastMessage: "Componentlar responsive bo'ldi",
            lastSeen: "30 minutes ago",
            unreadCount: 0,
            isOnline: true
        },
        {
            id: 5,
            name: "Olimjon Sodiqov",
            role: "Project Manager",
            avatar: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            lastMessage: "Meeting 3:00 da boshlanadi",
            lastSeen: "Just now",
            unreadCount: 7,
            isOnline: true
        },
    ]);

    const [search, setSearch] = useState("");

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.role.toLowerCase().includes(search.toLowerCase())
    );

    // DoubleTick komponenti
    const DoubleTick = ({ color = "#8696a0", size = 16 }) => (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <path
                d="M14.3 3.3L5.9 11.7L1.7 7.5"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M8.5 11.7L14.3 5.9"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    return (
        <div className="bg-[#0b141a] text-white min-h-screen w-full max-w-md border-r border-[#222d34]">
            {/* Header - Telegramga o'xshash */}
            <div className="bg-[#202c33] px-4 py-4 sticky top-0 z-10 shadow-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Profile avatar */}
                        <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center cursor-pointer hover:bg-teal-700 transition-colors">
                                <span className="font-bold text-lg">U</span>
                            </div>
                        </div>

                        <h1 className="text-lg font-semibold text-white">Chats</h1>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-3">
                        <button className="p-2 text-gray-300 hover:text-white hover:bg-[#2a3942] rounded-full transition-colors">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                        </button>
                        <button className="p-2 text-gray-300 hover:text-white hover:bg-[#2a3942] rounded-full transition-colors">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Search Bar - Telegram style */}
            <div className="p-3 bg-[#202c33] border-b border-[#222d34]">
                <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        className="w-full bg-[#2a3942] border-none rounded-lg py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:bg-[#222d34] focus:ring-2 focus:ring-teal-500 transition-all"
                        placeholder="Search or start new chat"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Userlar ro'yxati - Telegram style */}
            <div className="overflow-y-auto h-[calc(100vh-136px)] custom-scrollbar">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <div
                            key={user.id}
                            onClick={() => onSelectUser(user)}
                            className="flex items-center gap-4 p-3 hover:bg-[#2a3942] cursor-pointer border-b border-[#222d34] transition-all duration-200 active:bg-[#324a56]"
                        >
                            {/* Avatar with online status */}
                            <div className="relative flex-shrink-0">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-[#2a3942]"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=008069&color=fff&size=128`;
                                    }}
                                />
                                {user.isOnline && (
                                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0b141a]"></div>
                                )}
                            </div>

                            {/* User info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="text-white font-semibold truncate text-base">{user.name}</h3>
                                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                                        {user.lastSeen}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2 flex-1 min-w-0">
                                        {user.unreadCount === 0 ? (
                                            <DoubleTick color="#8696a0" size={14} />
                                        ) : (
                                            <DoubleTick color="#53bdeb" size={14} />
                                        )}
                                        <p className="text-sm text-gray-400 truncate flex-1">
                                            {user.lastMessage}
                                        </p>
                                    </div>

                                    {user.unreadCount! > 0 && (
                                        <span className="bg-green-500 text-white text-xs font-medium rounded-full min-w-[22px] h-5 flex items-center justify-center px-1.5 ml-2">
                                            {user.unreadCount! > 99 ? "99+" : user.unreadCount}
                                        </span>
                                    )}
                                </div>

                                {/* Role */}
                                <p className="text-xs text-gray-500 mt-1 truncate">{user.role}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400 p-8 text-center">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="opacity-50">
                            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                        <p className="mt-4 text-gray-400 text-lg">No users found</p>
                        <p className="text-gray-500 text-sm mt-2">Try searching with different keywords</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default User;