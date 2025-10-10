"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { fadeInUp, scaleIn } from "../animations/variants";

interface Message {
  id: number;
  name: string;
  message: string;
  emoji: string;
  timestamp: Date;
}

export default function Guestbook() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      name: "코딩초보",
      message: "딩코님 영상 보고 개발 시작했어요! 감사합니다 🙏",
      emoji: "🎓",
      timestamp: new Date("2024-01-15"),
    },
    {
      id: 2,
      name: "프론트개발자",
      message: "React 튜토리얼 최고입니다! 실무에 바로 적용했어요",
      emoji: "⚛️",
      timestamp: new Date("2024-01-14"),
    },
    {
      id: 3,
      name: "학생개발자",
      message: "설명이 너무 쉽고 재밌어요. 매일 보고 있습니다!",
      emoji: "📚",
      timestamp: new Date("2024-01-13"),
    },
  ]);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("💬");

  const emojis = ["💬", "❤️", "🔥", "👍", "🎉", "✨", "🚀", "💯"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && message.trim()) {
      const newMessage: Message = {
        id: Date.now(),
        name: name.trim(),
        message: message.trim(),
        emoji: selectedEmoji,
        timestamp: new Date(),
      };
      setMessages([newMessage, ...messages]);
      setName("");
      setMessage("");
      setSelectedEmoji("💬");
    }
  };

  return (
    <section className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-4 text-white"
          {...fadeInUp}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          팬 방명록 💌
        </motion.h2>
        <motion.p
          className="text-center text-gray-400 mb-12"
          {...fadeInUp}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          딩코딩코에게 응원 메시지를 남겨주세요!
        </motion.p>

        {/* Message Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-dark/50 rounded-xl p-6 border border-gray-800 mb-8"
          {...scaleIn}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm font-semibold">
              이름
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="닉네임을 입력하세요"
              maxLength={20}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm font-semibold">
              메시지
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="응원 메시지를 남겨주세요 💬"
              maxLength={200}
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {message.length}/200
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 mb-3 text-sm font-semibold">
              이모지 선택
            </label>
            <div className="flex gap-2 flex-wrap">
              {emojis.map((emoji) => (
                <motion.button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`text-3xl p-2 rounded-lg transition-all ${
                    selectedEmoji === emoji
                      ? "bg-primary/20 border-2 border-primary scale-110"
                      : "bg-gray-800 border-2 border-gray-700 hover:border-gray-600"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            type="submit"
            className="w-full bg-primary hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!name.trim() || !message.trim()}
          >
            메시지 남기기 ✉️
          </motion.button>
        </motion.form>

        {/* Messages List */}
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              className="bg-dark/50 rounded-xl p-6 border border-gray-800 hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className="text-4xl flex-shrink-0"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {msg.emoji}
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-semibold">{msg.name}</h4>
                    <span className="text-gray-500 text-sm">
                      {msg.timestamp.toLocaleDateString("ko-KR", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{msg.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
