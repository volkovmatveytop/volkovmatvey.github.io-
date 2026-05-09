// CL-02 · Страница клуба · P3
import React, { useState } from 'react';
import { ArrowLeft, Users, MessageSquare, Heart, Share2, MoreHorizontal, Plus } from 'lucide-react';
import { Screen } from '../../../types';
import { BottomNavBar } from '../../../components/layout';

interface ClubPageProps {
  onBack: () => void;
  onNavigate: (s: Screen) => void;
  onPost: (postId: string) => void;
  clubId?: string;
}

interface ClubPost {
  id: string;
  author: string;
  authorInitials: string;
  authorColor: string;
  time: string;
  text: string;
  image?: string;
  likes: number;
  comments: number;
  liked: boolean;
}

// TODO: заменить на API
const CLUB = {
  id: 'c1',
  name: 'Рыбалка и отдых',
  description: 'Обсуждаем места, снасти, делимся уловом. Организуем совместные рыбалки по выходным.',
  cover: '🎣',
  coverGradient: 'linear-gradient(135deg, #0E6648, #1D9E75)',
  category: 'Хобби',
  members: 47,
  isMember: true,
  memberAvatars: ['ВИ', 'АС', 'НК', 'МР', 'ОД'],
  avatarColors: ['#378ADD', '#F97316', '#1D9E75', '#A78BFA', '#EF9F27'],
};

const MOCK_POSTS: ClubPost[] = [
  {
    id: 'p1',
    author: 'Виктор И.',
    authorInitials: 'ВИ',
    authorColor: '#378ADD',
    time: '5 мин назад',
    text: 'Всем привет! В эту субботу едем на Волгу — клёв отличный, карась берёт с 6 утра. Кто с нами?',
    likes: 8,
    comments: 5,
    liked: true,
  },
  {
    id: 'p2',
    author: 'Андрей С.',
    authorInitials: 'АС',
    authorColor: '#F97316',
    time: '2 часа назад',
    text: 'Поймал вчера вечером трёх судаков! Место — за старым мостом. Спиннинг с виброхвостом 7 см.',
    likes: 14,
    comments: 9,
    liked: false,
  },
  {
    id: 'p3',
    author: 'Николай К.',
    authorInitials: 'НК',
    authorColor: '#1D9E75',
    time: '1 день назад',
    text: 'Ребята, купил новый карповый удильник. Если у кого есть опыт с таким — поделитесь настройками!',
    likes: 4,
    comments: 11,
    liked: false,
  },
];

const ClubPage = ({ onBack, onNavigate, onPost }: ClubPageProps) => {
  const [isMember, setIsMember] = useState(CLUB.isMember);
  const [posts, setPosts] = useState(MOCK_POSTS);

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  return (
    <div className="min-h-screen pb-32" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      {/* Обложка */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            height: 160,
            background: CLUB.coverGradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: 64 }}>{CLUB.cover}</span>
        </div>

        {/* Кнопка назад */}
        <button
          onClick={onBack}
          style={{
            position: 'absolute',
            top: 52,
            left: 16,
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
          }}
        >
          <ArrowLeft size={18} />
        </button>

        {/* Категория */}
        <div
          style={{
            position: 'absolute',
            top: 52,
            right: 16,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 8,
            padding: '4px 10px',
            color: '#fff',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {CLUB.category}
        </div>
      </div>

      <div className="px-5">
        {/* Название и кнопки */}
        <div className="flex items-start justify-between" style={{ marginTop: 16, marginBottom: 8 }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 800, margin: 0 }}>{CLUB.name}</h1>
            <p style={{ color: '#8B8FA8', fontSize: 13, margin: '6px 0 0', lineHeight: 1.5 }}>
              {CLUB.description}
            </p>
          </div>
        </div>

        {/* Участники */}
        <div className="flex items-center gap-3" style={{ marginBottom: 14 }}>
          <div className="flex" style={{ marginRight: 4 }}>
            {CLUB.memberAvatars.map((initials, i) => (
              <div
                key={i}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: CLUB.avatarColors[i],
                  border: '2px solid #0D0F14',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: i > 0 ? -8 : 0,
                  zIndex: CLUB.memberAvatars.length - i,
                  position: 'relative',
                }}
              >
                <span style={{ color: '#fff', fontSize: 9, fontWeight: 700 }}>{initials}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Users size={13} color="#8B8FA8" />
            <span style={{ color: '#8B8FA8', fontSize: 12 }}>{CLUB.members} участников</span>
          </div>
        </div>

        {/* Кнопка вступить/выйти */}
        <button
          onClick={() => setIsMember(!isMember)}
          style={{
            width: '100%',
            height: 48,
            borderRadius: 14,
            background: isMember ? 'transparent' : '#F97316',
            border: isMember ? '1px solid #232638' : 'none',
            color: isMember ? '#8B8FA8' : '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 20,
            transition: 'all 0.2s',
          }}
        >
          {isMember ? 'Выйти из клуба' : 'Вступить в клуб'}
        </button>

        {/* Разделитель + «Новый пост» */}
        <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
          <span style={{ color: '#8B8FA8', fontSize: 13, fontWeight: 700 }}>
            Лента клуба
          </span>
          {isMember && (
            <button
              style={{
                background: 'rgba(249,115,22,0.12)',
                border: '1px solid rgba(249,115,22,0.25)',
                borderRadius: 8,
                padding: '4px 12px',
                color: '#F97316',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Plus size={13} />
              Написать
            </button>
          )}
        </div>

        {/* Посты */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {posts.map(post => (
            <div
              key={post.id}
              style={{
                background: '#1A1D26',
                border: '1px solid #232638',
                borderRadius: 16,
                padding: '14px',
              }}
            >
              {/* Автор + время */}
              <div className="flex items-center gap-3" style={{ marginBottom: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: post.authorColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{post.authorInitials}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>{post.author}</div>
                  <div style={{ color: '#4B4F63', fontSize: 11 }}>{post.time}</div>
                </div>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4B4F63' }}>
                  <MoreHorizontal size={16} />
                </button>
              </div>

              {/* Текст */}
              <p style={{ color: '#E2E4EC', fontSize: 13, lineHeight: 1.6, margin: '0 0 12px' }}>
                {post.text}
              </p>

              {/* Действия */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: post.liked ? '#F97316' : '#4B4F63',
                    padding: 0,
                  }}
                >
                  <Heart size={15} fill={post.liked ? '#F97316' : 'none'} />
                  <span style={{ fontSize: 12, fontWeight: post.liked ? 700 : 400 }}>{post.likes}</span>
                </button>
                <button
                  onClick={() => onPost(post.id)}
                  className="flex items-center gap-1"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4B4F63', padding: 0 }}
                >
                  <MessageSquare size={15} />
                  <span style={{ fontSize: 12 }}>{post.comments}</span>
                </button>
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4B4F63', padding: 0, marginLeft: 'auto' }}
                >
                  <Share2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNavBar activeScreen="more" onNavigate={onNavigate} />
    </div>
  );
};

export default ClubPage;
