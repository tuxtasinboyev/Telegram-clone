"use client";
import { useEffect, useState } from "react";
import { HiCog, HiFolder, HiMenu, HiUser } from "react-icons/hi";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import SettingsModal from "../modal/SettingsModal";
import User from "./user";
import ChatBox from "../chat/ChatBox";

export default function Main() {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [bgImage, setBgImage] = useState<string>("");
    const [selectedUser, setSelectedUser] = useState<any>(null); // 🔹 tanlangan user

    useEffect(() => {
        const savedBg = localStorage.getItem("bgImage");
        if (savedBg) setBgImage(savedBg);

        const onStorage = () => {
            const newBg = localStorage.getItem("bgImage");
            setBgImage(newBg || "");
        };
        window.addEventListener("storage", onStorage);

        return () => window.removeEventListener("storage", onStorage);
    }, []);

    return (
        <div>
            <main className="flex bg-[#0f1f27]">
                {/* Chap Panel */}
                <section className="flex">
                    <div className="flex flex-col p-5 h-screen justify-between bg-[#0f1f27] text-white">
                        {/* Yuqoridagi ikonlar */}
                        <div className="flex flex-col gap-10">
                            <div className="flex justify-center">
                                <HiMenu className="w-8 h-8 text-white" />
                            </div>

                            {/* Chats */}
                            <div className="flex flex-col items-center">
                                <HiChatBubbleLeftRight className="w-8 h-8 text-blue-500" />
                                <h1 className="text-sm mt-1">Chats</h1>
                            </div>

                            {/* Personal */}
                            <div className="flex flex-col items-center">
                                <HiUser className="w-8 h-8 text-green-500" />
                                <h1 className="text-sm mt-1">Personal</h1>
                            </div>

                            {/* Groups */}
                            <div className="flex flex-col items-center">
                                <HiFolder className="w-8 h-8 text-yellow-500" />
                                <h1 className="text-sm mt-1">Groups</h1>
                            </div>

                            {/* Settings */}
                            <div
                                className="flex flex-col items-center cursor-pointer"
                                onClick={() => setIsModalOpen(true)}
                            >
                                <HiCog className="w-8 h-8 text-gray-400 hover:text-white transition" />
                                <h1 className="text-sm mt-1">Settings</h1>
                            </div>
                            {/* Modal */}
                            <SettingsModal
                                isOpen={isModalOpen}
                                onClose={() => setIsModalOpen(false)}
                                setBgImage={setBgImage}
                            />
                        </div>
                    </div>

                    {/* User panel */}
                    <User onSelectUser={setSelectedUser} />
                </section>

                {/* Chat Body Section */}
                <section
                    className="min-h-screen w-full flex-1"
                    style={{
                        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    {selectedUser ? (
                        <ChatBox user={selectedUser} /> // 🔹 user bosilganda ChatBox ochiladi
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                            <p>Select a user to start chatting</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
