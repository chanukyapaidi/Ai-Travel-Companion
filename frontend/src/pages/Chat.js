import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { aiService } from '../services';
import toast from 'react-hot-toast';
export const Chat = () => {
    const [messages, setMessages] = useState([
        {
            id: '1',
            role: 'assistant',
            content: 'Hello! I\'m your AI Travel Assistant. Ask me anything about travel planning, destinations, packing, visas, and more. How can I help you today?',
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim())
            return;
        const userMessage = {
            id: String(Date.now()),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        try {
            const aiMessages = messages
                .filter((m) => m.role === 'user' || m.role === 'assistant')
                .map((m) => ({
                role: m.role,
                content: m.content,
            }));
            const response = await aiService.chat([
                ...aiMessages,
                { role: 'user', content: userMessage.content },
            ]);
            const assistantMessage = {
                id: String(Date.now() + 1),
                role: 'assistant',
                content: response,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMessage]);
        }
        catch (error) {
            const serverMsg = error?.response?.data?.message;
            if (serverMsg) {
                toast.error(serverMsg);
            }
            else {
                toast.error('Failed to get response. Please try again.');
            }
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsxs("div", { className: "h-screen flex flex-col", children: [_jsxs(motion.div, { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, className: "px-6 py-4 border-b border-border", children: [_jsxs("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [_jsx(MessageCircle, { className: "w-6 h-6 text-primary" }), "Travel AI Assistant"] }), _jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Ask anything about your travels" })] }), _jsxs("div", { className: "flex-1 overflow-y-auto px-6 py-4 space-y-4", children: [messages.map((message, index) => (_jsx(motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: index * 0.05 }, className: `flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`, children: _jsxs("div", { className: `max-w-md px-4 py-3 rounded-lg ${message.role === 'user'
                                ? 'bg-primary text-primary-foreground rounded-br-none'
                                : 'bg-card border-2 border-border rounded-bl-none'}`, children: [_jsx("p", { className: "text-sm whitespace-pre-wrap", children: message.content }), _jsx("p", { className: "text-xs mt-2 opacity-70", children: message.timestamp.toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    }) })] }) }, message.id))), isLoading && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "flex justify-start", children: _jsx(Card, { className: "px-4 py-3", children: _jsxs("div", { className: "flex gap-2", children: [_jsx("div", { className: "w-2 h-2 bg-primary rounded-full animate-bounce" }), _jsx("div", { className: "w-2 h-2 bg-primary rounded-full animate-bounce delay-100" }), _jsx("div", { className: "w-2 h-2 bg-primary rounded-full animate-bounce delay-200" })] }) }) })), _jsx("div", { ref: messagesEndRef })] }), _jsx("div", { className: "border-t border-border px-6 py-4 bg-card", children: _jsxs("form", { onSubmit: handleSubmit, className: "flex gap-2", children: [_jsx(Input, { type: "text", placeholder: "Type your message...", value: input, onChange: (e) => setInput(e.target.value), disabled: isLoading, className: "flex-1" }), _jsx(Button, { type: "submit", disabled: isLoading || !input.trim(), className: "gap-2", children: _jsx(Send, { className: "w-4 h-4" }) })] }) })] }));
};
