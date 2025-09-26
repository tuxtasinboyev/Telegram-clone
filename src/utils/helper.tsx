const DoubleTick = ({ color = "#00BFFF", size = 24 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="inline-block"
    >
        {/* Birinchi tick */}
        <polyline points="2 14 7 19 14 10" />
        {/* Ikkinchi tick (parallel va biroz o‘ngroqda) */}
        <polyline points="6 16 11 21 20 10" />
    </svg>
);

export default DoubleTick;

export  interface Message {
    id: number;
    text?: string;
    image?: string;
    audio?: string;
    sender: string;
    time: string;
    status?: "sent" | "delivered" | "read";
    replyTo?: number;
}

export  interface ChatBoxProps {
    user: {
        name: string;
        avatar?: string;
        role?: string;
        lastSeen?: string;
    };
}
