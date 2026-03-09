// @ts-nocheck
'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import type { SajuResult } from '@/lib/saju/ISajuEngine';
import DOMPurify from 'isomorphic-dompurify';

interface Props {
    sajuData: SajuResult | null;
    userName?: string;
}

export default function SajuChatBox({ sajuData, userName }: Props) {
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const [chatInput, setChatInput] = useState('');
    const [hasGreeted, setHasGreeted] = useState(false);

    const chat = useChat({
        api: '/api/chat',
        body: { sajuData, userName },
        onError: (err) => { console.error('AI 챗봇 오류:', err); },
        id: 'saju-chat-final-v7'
    });

    const { messages, sendMessage, status, setMessages } = chat;

    // 수동 인사말 설정 (initialMessages가 안 먹힐 경우를 대비)
    useEffect(() => {
        if (!hasGreeted && sajuData && messages.length === 0) {
            setMessages([
                {
                    id: 'welcome-' + Date.now(),
                    role: 'assistant',
                    content: `안녕하세요${userName ? `, ${userName}님` : ''}! 🥝 무엇이든 물어보세요.`,
                }
            ]);
            setHasGreeted(true);
        }
    }, [sajuData, messages.length, hasGreeted, userName, setMessages]);

    // 자동 스크롤
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, status]);

    const getMessageText = (m: any): string => {
        if (m.parts && Array.isArray(m.parts)) {
            return m.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text ?? '').join('');
        }
        return typeof m.content === 'string' ? m.content : '';
    };

    const renderMarkdown = (text: string) => {
        if (!text) return '';
        const html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary); font-weight: 700;">$1</strong>')
            .replace(/\n\n/g, '</p><p style="margin-top: 10px;">')
            .replace(/\n/g, '<br />');
        return DOMPurify.sanitize(html, {
            ALLOWED_TAGS: ['p', 'strong', 'br', 'em', 'ul', 'li'],
            ALLOWED_ATTR: ['style'],
        });
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        const content = chatInput.trim();
        if (!content || status !== 'ready') return;

        setChatInput('');
        try {
            await sendMessage(
                { text: content },
                { body: { sajuData, userName } }
            );
        } catch (err) {
            console.error('[SajuChatBox] Send error:', err);
        }
    };

    const isThinking = status === 'submitted' || status === 'streaming';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '520px', background: 'var(--bg-card)', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.02)' }}>
                <span style={{ fontSize: '20px' }}>🥝</span>
                <div>
                    <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#BEF264', margin: 0, fontFamily: '"Roboto Mono", monospace', letterSpacing: '0.05em' }}>키위동자 AI 챗봇</h2>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: status === 'error' ? '#EF4444' : '#84CC16', boxShadow: `0 0 8px ${status === 'error' ? '#EF4444' : '#84CC16'}` }} />
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{status === 'error' ? '오류' : '온라인'}</span>
                </div>
            </div>

            <div ref={chatContainerRef} style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map((m) => {
                    const isUser = m.role === 'user';
                    const text = getMessageText(m);
                    if (!text && !isUser) return null;

                    return (
                        <div key={m.id} style={{ display: 'flex', flexDirection: isUser ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: '8px' }}>
                            {!isUser && <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(132,204,22,0.08)', border: '1px solid rgba(132,204,22,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '14px' }}>🥝</div>}
                            <div style={{ maxWidth: '78%', padding: isUser ? '10px 16px' : '14px 18px', borderRadius: isUser ? '18px 18px 4px 18px' : '4px 18px 18px 18px', background: isUser ? '#84CC16' : 'rgba(255,255,255,0.05)', border: isUser ? 'none' : '1px solid var(--border)', color: isUser ? '#0F0F18' : 'var(--text-primary)', fontSize: '14px', lineHeight: 1.65 }}>
                                {isUser ? <span>{text}</span> : <div dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }} />}
                            </div>
                        </div>
                    );
                })}

                {isThinking && (
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(132,204,22,0.08)', border: '1px solid rgba(132,204,22,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '14px' }}>🥝</div>
                        <div style={{ padding: '14px 20px', borderRadius: '4px 18px 18px 18px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginRight: '4px' }}>답장 쓰는 중</span>
                            <span className="chat-dot"></span>
                            <span className="chat-dot"></span>
                            <span className="chat-dot"></span>
                        </div>
                    </div>
                )}
            </div>

            <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg-page)' }}>
                <form onSubmit={handleSend} style={{ display: 'flex', gap: '8px' }}>
                    <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="사주 관련 질문을 자유롭게 입력하세요..." disabled={status !== 'ready'} style={{ flex: 1, padding: '12px 18px', borderRadius: '24px', border: '1px solid var(--border)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '14px', outline: 'none' }} />
                    <button type="submit" disabled={status !== 'ready' || !chatInput.trim()} style={{ width: '44px', height: '44px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: (status !== 'ready' || !chatInput.trim()) ? 'rgba(255,255,255,0.08)' : '#84CC16', color: (status !== 'ready' || !chatInput.trim()) ? 'var(--text-muted)' : '#0F0F18', cursor: (status !== 'ready' || !chatInput.trim()) ? 'not-allowed' : 'pointer', flexShrink: 0 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}
