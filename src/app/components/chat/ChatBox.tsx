"use client";

import { ChatBoxProps, Message } from "@/utils/helper";
import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
    FaCheckDouble,
    FaImage,
    FaMicrophone,
    FaPaperPlane,
    FaPhone,
    FaRegCheckCircle,
    FaRegCopy,
    FaReply,
    FaSmile,
    FaTrash
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import UserProfileModal from "../modal/UserProfileModal";

export default function ChatBox({ user }: ChatBoxProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Salom! Qandaysiz?",
            sender: "user",
            time: "10:00",
            status: "read"
        }
    ]);
    const [input, setInput] = useState("");
    const [recording, setRecording] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
    const [tgUsername, setTgUsername] = useState("");
    const [showCamera, setShowCamera] = useState(false);
    const [replyingTo, setReplyingTo] = useState<Message | null>(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);


    // LocalStorage'dan xabarlarni olish
    useEffect(() => {
        const saved = localStorage.getItem(`chat_${user.name}`);
        if (saved) {
            try {
                const parsedMessages = JSON.parse(saved);
                setMessages(parsedMessages);
            } catch (error) {
                console.error("Xabarlarni o'qishda xato:", error);
            }
        }
    }, [user.name]);

    // LocalStorage ga yozish
    useEffect(() => {
        try {
            localStorage.setItem(`chat_${user.name}`, JSON.stringify(messages));
        } catch (error) {
            console.error("Xabarlarni saqlashda xato:", error);
        }
    }, [messages, user.name]);

    // Avtoscroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Xabar yuborish
    const sendMessage = (e?: FormEvent) => {
        e?.preventDefault();
        if (!input.trim() && !replyingTo) return;

        const newMessage: Message = {
            id: Date.now(),
            text: input,
            sender: "me",
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
            status: "sent",
            replyTo: replyingTo?.id
        };

        setMessages((prev) => [...prev, newMessage]);
        setInput("");
        setReplyingTo(null);
        // Avto-javob faqat me yuborgan xabardan keyin
        autoReply(newMessage);


        // Statusni yangilash
        setTimeout(() => {
            setMessages(prev => prev.map(msg =>
                msg.id === newMessage.id ? { ...msg, status: "delivered" } : msg
            ));
        }, 1000);

        setTimeout(() => {
            setMessages(prev => prev.map(msg =>
                msg.id === newMessage.id ? { ...msg, status: "read" } : msg
            ));
        }, 3000);

        // ✅ Avto-javob faqat yangi xabardan keyin
        // autoReply({
        //     id: newMessage.id,
        //     sender: "me",
        //     text: newMessage.text,
        //     time: newMessage.time
        // });
    };


    // Rasm yuklash
    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Faqat rasm fayllarini qabul qilish
        if (!file.type.startsWith('image/')) {
            alert('Iltimos, faqat rasm fayllarini yuklang!');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const newMessage: Message = {
                id: Date.now(),
                image: reader.result as string,
                sender: "me",
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                status: "sent",
            };
            setMessages((prev) => [...prev, newMessage]);
        };
        reader.readAsDataURL(file);
    };

    // Audio yozib olish
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            const chunks: BlobPart[] = [];

            recorder.ondataavailable = (e) => chunks.push(e.data);
            recorder.onstop = () => {
                const audioBlob = new Blob(chunks, { type: "audio/webm" });
                const audioUrl = URL.createObjectURL(audioBlob);

                const newMessage: Message = {
                    id: Date.now(),
                    audio: audioUrl,
                    sender: "me",
                    time: new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
                    status: "sent",
                };
                setMessages((prev) => [...prev, newMessage]);

                // Streamni tozalash
                stream.getTracks().forEach(track => track.stop());
            };

            recorder.start();
            setMediaRecorder(recorder);
            setRecording(true);
        } catch (err) {
            console.error("Microphone permission error:", err);
            alert("Microfon ruxsati kerak!");
        }
    };
    const autoReply = useCallback((message: Message) => {
        // Bu yerda sender "me" bo'lsa ham javob beramiz
        setTimeout(() => {
            const replies = [
                "Yaxshi, rahmat! Sizchi?",
                "Qiziqarli fikr!",
                "Kuting, tekshirib ko'ray...",
                "Sizning fikringiz juda muhim",
                "Buni ko'rib chiqamiz",
                "Tushunarli, davom eting",
                "Qanday yordam bera olaman?",
                "Bu haqida o'ylab ko'ramiz",
                "Rahmat, sizning fikringiz qadrli!",
                "Qiziqarli, batafsilroq aytib bering",
                "Tushundim, davom etamizmi?",
                "Siz bilan suhbatlashish yoqdi!",
                "Keling, bu mavzuda chuqurroq gaplashaylik",
                "Fikringiz uchun rahmat!",
                "Qanday yana yordam bera olaman?",
                "Bu ajoyib fikr!"
            ];

            const randomReply = replies[Math.floor(Math.random() * replies.length)];

            const replyMessage: Message = {
                id: Date.now() + Math.random(),
                text: `${randomReply} (avto-javob)`,
                sender: "user",
                time: new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                status: "read",
                replyTo: message.id
            };

            setMessages(prev => [...prev, replyMessage]);
        }, 2000 + Math.random() * 3000);
    }, []);


    const stopRecording = () => {
        if (mediaRecorder && recording) {
            mediaRecorder.stop();
            setRecording(false);
        }
    };

    // Xabarni o'chirish
    const deleteMessage = (id: number) => {
        setMessages(prev => prev.filter(msg => msg.id !== id));
    };




    const handleTelegramCall = () => {
        const username = tgUsername.trim();

        if (!username) {
            alert("Iltimos, Telegram username kiriting! Masalan: @username");
            return;
        }

        const formattedUsername = username.startsWith("@") ? username.slice(1) : username;
        const telegramUrl = `https://t.me/${formattedUsername}`;
        window.open(telegramUrl, "_blank", "noopener,noreferrer");
    };

    // Reply qilish
    const handleReply = (message: Message) => {
        setReplyingTo(message);
    };

    // Xabarni nusxalash
    const copyMessage = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            // Kichik notification ko'rsatish mumkin
        } catch (err) {
            console.error("Nusxalashda xato:", err);
        }
    };

    // Status ikonkasi
    const getStatusIcon = (status?: string) => {
        switch (status) {
            case "sent": return <FaRegCheckCircle className="text-gray-400" size={12} />;
            case "delivered": return <FaCheckDouble className="text-gray-400" size={12} />;
            case "read": return <FaCheckDouble className="text-blue-400" size={12} />;
            default: return null;
        }
    };

    // Emoji qo'shish funksiyasi
    const addEmoji = (emoji: string) => {
        setInput(prev => prev + emoji);
        setShowEmojiPicker(false);
    };

    return (
        <div className="flex flex-col h-screen  relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 via-gray-900/50 to-gray-900/80"></div>

            {/* 🔹 Header */}
            <div className="relative z-10 flex items-center justify-between bg-gradient-to-r from-gray-800 to-gray-900 p-4 border-b border-gray-700/50 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="relative" onClick={() => setIsProfileOpen(true)}>
                        <img
                            src={user.avatar || 'data:image/jpeg;base64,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'}
                            alt="avatar"
                            className="w-12 h-12 rounded-full border-2 border-blue-500/50 shadow-lg"
                            onClick={() => setIsProfileOpen(true)}
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                    </div>
                    <div onClick={() => setIsProfileOpen(true)}>
                        <h2 className="text-white font-bold text-lg">{user.name}</h2>
                        <p className="text-green-400 text-sm flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            {user.role || "online"}
                        </p>
                    </div>
                </div>
                <UserProfileModal
                    isOpen={isProfileOpen}
                    onClose={() => setIsProfileOpen(false)}
                    name={user.name}
                    avatar={user.avatar}
                    role={user.role}
                />



                <div className="flex items-center gap-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="@username"
                            value={tgUsername}
                            onChange={(e) => setTgUsername(e.target.value)}
                            className="px-3 py-2 rounded-full bg-gray-700/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm border border-gray-600/50"
                        />
                    </div>

                    <div className="flex items-center gap-3 text-gray-300">
                        <button
                            onClick={handleTelegramCall}
                            className="p-2 rounded-full bg-green-600/20 hover:bg-green-600/30 transition-all duration-300 hover:scale-110 group"
                            title="Telegram call"
                        >
                            <FaPhone className="group-hover:text-green-400 transition-colors" size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* 🔹 Chat content */}
            <div className="relative z-10 flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
                {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <p>Hozircha xabarlar yo'q. Birinchi xabarni yuboring!</p>
                    </div>
                ) : (
                    messages.map((msg) => {
                        const repliedMessage = msg.replyTo ? messages.find(m => m.id === msg.replyTo) : null;

                        return (
                            <div
                                key={msg.id}
                                className={`group flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`relative max-w-md p-4 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] ${msg.sender === "me"
                                        ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none"
                                        : "bg-gradient-to-br from-gray-700 to-gray-800 text-gray-200 rounded-bl-none"
                                        }`}
                                >
                                    {/* Reply indicator */}
                                    {repliedMessage && (
                                        <div className={`mb-2 p-2 rounded-lg border-l-4 ${msg.sender === "me" ? "border-blue-300 bg-blue-500/20" : "border-gray-400 bg-gray-600/20"
                                            }`}>
                                            <p className="text-xs opacity-80 truncate">
                                                {repliedMessage.text || "Media"}
                                            </p>
                                        </div>
                                    )}

                                    {msg.text && <p className="break-words">{msg.text}</p>}

                                    {msg.image && (
                                        <img
                                            src={msg.image}
                                            alt="sent"
                                            className="mt-2 rounded-xl max-h-80 shadow-lg object-cover w-full cursor-pointer"
                                            onClick={() => setFullscreenImage(msg.image!)}
                                        />
                                    )}
                                    {fullscreenImage && (
                                        <div
                                            className="fixed inset-0 bg-black/90 flex items-center justify-center z-[2000]"
                                            onClick={() => setFullscreenImage(null)}
                                        >
                                            <img
                                                src={fullscreenImage}
                                                className="max-w-full max-h-full rounded-lg shadow-2xl object-contain"
                                            />
                                        </div>
                                    )}





                                    {msg.audio && (
                                        <audio
                                            controls
                                            src={msg.audio}
                                            className="mt-2 w-full rounded-lg"
                                        />
                                    )}

                                    <div className="flex items-center justify-between mt-2">
                                        <p className="text-xs opacity-70">{msg.time}</p>
                                        <div className="flex items-center gap-1">
                                            {getStatusIcon(msg.status)}
                                        </div>
                                    </div>

                                    {/* Message actions */}
                                    <div className={`absolute top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-1 ${msg.sender === "me" ? "-left-12" : "-right-12"
                                        }`}>
                                        <button
                                            onClick={() => handleReply(msg)}
                                            className="p-1.5 bg-gray-700/80 rounded-full hover:bg-gray-600 transition-colors"
                                            title="Reply"
                                        >
                                            <FaReply size={12} className="text-white" />
                                        </button>

                                        {msg.text && (
                                            <button
                                                onClick={() => copyMessage(msg.text!)}
                                                className="p-1.5 bg-gray-700/80 rounded-full hover:bg-gray-600 transition-colors"
                                                title="Copy"
                                            >
                                                <FaRegCopy size={12} className="text-white" />
                                            </button>
                                        )}

                                        {msg.sender === "me" && (
                                            <button
                                                onClick={() => deleteMessage(msg.id)}
                                                className="p-1.5 bg-red-600/80 rounded-full hover:bg-red-500 transition-colors"
                                                title="Delete"
                                            >
                                                <FaTrash size={12} className="text-white" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Reply indicator */}
            {replyingTo && (
                <div className="relative z-10 bg-gray-800/80 border-t border-gray-700/50 p-3 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                            <FaReply className="text-blue-400" size={14} />
                            <span>Replying to {replyingTo.sender === "me" ? "yourself" : user.name}</span>
                            <p className="text-xs opacity-70 truncate max-w-xs">
                                {replyingTo.text || "Media"}
                            </p>
                        </div>
                        <button
                            onClick={() => setReplyingTo(null)}
                            className="p-1 hover:bg-gray-700/50 rounded-full transition-colors"
                        >
                            <IoClose size={14} />
                        </button>
                    </div>
                </div>
            )}

            {/* Emoji Picker */}
            {showEmojiPicker && (
                <div className="absolute bottom-20 left-4 bg-gray-800 rounded-2xl p-4 shadow-2xl z-20">
                    <div className="grid grid-cols-6 gap-2">
                        {[
                            '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄',
                            '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴',
                            '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺',
                            '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹',
                            '😻', '😼', '😽', '🙀', '😿', '😾', '🙌', '👏', '🤝', '👍', '👎', '👊',
                            '✊', '🤛', '🖖', '👋', '🤙', '💪', '🦵', '🦶', '✌️', '🤞', '🤟', '🤘',
                            '👌', '🤌', '🤏', '👈', '👉', '👆', '👇', '☝️', '✋', '🖐', '🤚'
                        ].map(emoji => (
                            <button
                                key={emoji}
                                onClick={() => addEmoji(emoji)}
                                className="p-2 hover:bg-gray-700 rounded-lg text-2xl transition-colors"
                            >
                                {emoji}
                            </button>
                        ))}

                    </div>
                </div>
            )}

            {/* 🔹 Input area */}
            <form
                onSubmit={sendMessage}
                className="relative flex items-center gap-3 p-4 bg-gradient-to-t from-gray-900/95 to-gray-800/95 border-t border-gray-700/50 shadow-2xl backdrop-blur-sm"
            >
                <div className="flex items-center gap-2">
                    {/* Emoji button */}
                    <button
                        type="button"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="p-3 text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-full transition-all duration-300"
                    >
                        <FaSmile size={18} />
                    </button>


                    {/* Image upload */}
                    <label className="p-3 text-gray-400 hover:text-green-400 hover:bg-green-400/10 rounded-full transition-all duration-300 cursor-pointer">
                        <FaImage size={18} />
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                </div>

                {/* Input field */}
                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Write a message..."
                        className="w-full p-4 rounded-2xl bg-gray-700/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-gray-600/50 backdrop-blur-sm pr-12"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                sendMessage();
                            }
                        }}
                    />

                    {/* Voice record button */}
                    <button
                        type="button"
                        onMouseDown={startRecording}
                        onMouseUp={stopRecording}
                        onTouchStart={startRecording}
                        onTouchEnd={stopRecording}
                        className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-300 ${recording
                            ? "text-red-400 bg-red-400/20 animate-pulse"
                            : "text-gray-400 hover:text-red-400 hover:bg-red-400/10"
                            }`}
                    >
                        <FaMicrophone size={18} />
                    </button>
                </div>

                {/* Send button */}
                <button
                    type="submit"
                    disabled={!input.trim() && !replyingTo}
                    className="p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl hover:from-blue-700 hover:to-blue-800 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-blue-500/25 hover:scale-105 disabled:hover:scale-100"
                >
                    <FaPaperPlane size={18} />
                </button>
            </form>

            {/* Custom scrollbar styles */}
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.5);
                }
            `}</style>
        </div>
    );
}