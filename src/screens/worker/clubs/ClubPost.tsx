// CL-04 · Пост клуба · P3
import React, { useState } from 'react';
import { ArrowLeft, Heart, Send, MoreHorizontal } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface ClubPostProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  postId?: string;
}

interface Comment {
  id: string;
  author: string;
  initials: string;
  color: string;
  time: string;
  text: string;
  likes: number;
  liked: boolean;
}

// TODO: заменить на API
const POST = {
  id: 'p1',
  author: 'Виктор И.',
  authorInitials: 'ВИ',
  authorColor: '#378ADD',
  time: '5 мин назад',
  text: 'Всем привет! В эту субботу едем на Волгу — клёв отличный, карась берёт с 6 утра. Кто с нами? Выезд от проходной в 5:30, возвращаемся к 14:00.',
  likes: 8,
  reactions: [
    { emoji: '👍', count: 5 },
    { emoji: '🎣', count: 3 },
    { emoji: '🔥', count: 2 },
  ],
};

const MOCK_COMMENTS: Comment[] = [
  {
    id: 'cm1',
    author: 'Андрей С.',
    initials: 'АС',
    color: '#F97316',
    time: '3 мин назад',
    text: 'Я в деле! Возьму спиннинг и фидер.',
    likes: 2,
    liked: false,
  },
  {
    id: 'cm2',
    author: 'Николай К.',
    initials: 'НК',
    color: '#1D9E75',
    time: '2 мин назад',
    text: 'Место у старого моста или новый берег?',
    likes: 0,
    liked: false,
  },
  {
    id: 'cm3',
    author: 'Виктор И.',
    initials: 'ВИ',
    color: '#378ADD',
    time: '1 мин назад',
    text: 'Старый берег, там прикормка уже готова с вечера 😄',
    likes: 3,
    liked: true,
  },
];

const ALL_REACTIONS = ['👍', '🎣', '🔥', '❤️', '😄', '👏'];

const ClubPost = ({ onBack, onNavigate }: ClubPostProps) => {
  const [postLiked, setPostLiked] = useState(false);
  const [postLikes, setPostLikes] = useState(POST.likes);
  const [reactions, setReactions] = useState(POST.reactions);
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [commentText, setCommentText] = useState('');
  const [showReactionPicker, setShowReactionPicker] = useState(false);

  const togglePostLike = () => {
    setPostLiked(!postLiked);
    setPostLikes(prev => postLiked ? prev - 1 : prev + 1);
  };

  const addReaction = (emoji: string) => {
    setReactions(prev => {
      const existing = prev.find(r => r.emoji === emoji);
      if (existing) {
        return prev.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r);
      }
      return [...prev, { emoji, count: 1 }];
    });
    setShowReactionPicker(false);
  };

  const sendComment = () => {
    if (!commentText.trim()) return;
    setComments(prev => [...prev, {
      id: `cm${Date.now()}`,
      author: 'Вы',
      initials: 'ВЫ',
      color: '#A78BFA',
      time: 'только что',
      text: commentText.trim(),
      likes: 0,
      liked: false,
    }]);
    setCommentText('');
  };

  const toggleCommentLike = (commentId: string) => {
    setComments(prev => prev.map(c =>
      c.id === commentId
        ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
        : c
    ));
  };

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Шапка */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: '#1A1D26', border: '1px solid #232638',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>Пост клуба</h1>
      </div>

      <div className="px-5 space-y-4">
        {/* Пост */}
        <div
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 18,
            padding: '16px',
          }}
        >
          {/* Автор */}
          <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                background: POST.authorColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{POST.authorInitials}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>{POST.author}</div>
              <div style={{ color: '#4B4F63', fontSize: 12 }}>{POST.time}</div>
            </div>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4B4F63' }}>
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* Текст */}
          <p style={{ color: '#E2E4EC', fontSize: 14, lineHeight: 1.65, margin: '0 0 14px' }}>
            {POST.text}
          </p>

          {/* Реакции */}
          <div className="flex items-center flex-wrap gap-2" style={{ marginBottom: 10 }}>
            {reactions.map(r => (
              <button
                key={r.emoji}
                onClick={() => addReaction(r.emoji)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid #232638',
                  borderRadius: 20,
                  padding: '4px 10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 14 }}>{r.emoji}</span>
                <span style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 600 }}>{r.count}</span>
              </button>
            ))}
            <button
              onClick={() => setShowReactionPicker(!showReactionPicker)}
              style={{
                background: 'transparent',
                border: '1px dashed #232638',
                borderRadius: 20,
                padding: '4px 10px',
                cursor: 'pointer',
                color: '#4B4F63',
                fontSize: 13,
              }}
            >
              +
            </button>
          </div>

          {/* Пикер реакций */}
          {showReactionPicker && (
            <div
              className="flex gap-2"
              style={{
                background: '#13151C',
                border: '1px solid #232638',
                borderRadius: 14,
                padding: '8px 12px',
                marginBottom: 10,
              }}
            >
              {ALL_REACTIONS.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => addReaction(emoji)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, padding: '2px' }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          {/* Лайк */}
          <div style={{ borderTop: '1px solid #232638', paddingTop: 10 }}>
            <button
              onClick={togglePostLike}
              className="flex items-center gap-2"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: postLiked ? '#F97316' : '#4B4F63',
                padding: 0,
              }}
            >
              <Heart size={16} fill={postLiked ? '#F97316' : 'none'} />
              <span style={{ fontSize: 13, fontWeight: postLiked ? 700 : 400 }}>
                {postLikes} {postLikes === 1 ? 'лайк' : postLikes < 5 ? 'лайка' : 'лайков'}
              </span>
            </button>
          </div>
        </div>

        {/* Комментарии */}
        <div>
          <div style={{ color: '#8B8FA8', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', marginBottom: 10 }}>
            КОММЕНТАРИИ ({comments.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {comments.map(comment => (
              <div
                key={comment.id}
                style={{
                  background: '#1A1D26',
                  border: '1px solid #232638',
                  borderRadius: 14,
                  padding: '12px 14px',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: comment.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>{comment.initials}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                      <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>{comment.author}</span>
                      <span style={{ color: '#4B4F63', fontSize: 11 }}>{comment.time}</span>
                    </div>
                    <p style={{ color: '#E2E4EC', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                      {comment.text}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleCommentLike(comment.id)}
                    className="flex items-center gap-1"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: comment.liked ? '#F97316' : '#4B4F63',
                      flexShrink: 0,
                      padding: 0,
                    }}
                  >
                    <Heart size={13} fill={comment.liked ? '#F97316' : 'none'} />
                    {comment.likes > 0 && (
                      <span style={{ fontSize: 11 }}>{comment.likes}</span>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Поле ввода комментария */}
        <div
          className="flex items-center gap-2"
          style={{
            background: '#1A1D26',
            border: '1px solid #232638',
            borderRadius: 14,
            padding: '6px 6px 6px 14px',
          }}
        >
          <input
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendComment(); } }}
            placeholder="Написать комментарий..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: 14,
              fontFamily: 'Inter, sans-serif',
              outline: 'none',
            }}
          />
          <button
            onClick={sendComment}
            disabled={!commentText.trim()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: commentText.trim() ? '#F97316' : '#232638',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: commentText.trim() ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
          >
            <Send size={16} color={commentText.trim() ? '#fff' : '#4B4F63'} />
          </button>
        </div>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default ClubPost;
