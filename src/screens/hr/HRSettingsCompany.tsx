// HS-02 · Настройки предприятия · P1
import React, { useState } from 'react';
import { ArrowLeft, Upload, Plus, X, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Screen } from '../../types';
import { HRSidebar } from '../../components/layout';

// TODO: заменить на API
const INTEGRATIONS = [
  { id: '1cs',   label: '1С:ЗУП',            status: 'ok'     as const },
  { id: 'scud',  label: 'СКУД',               status: 'ok'     as const },
  { id: 'ros',   label: 'Роспотребнадзор API', status: 'error'  as const },
];

const HR_ADMINS = [
  { id: '1', name: 'Иванова Марина П.',   email: 'ivanova@factory.ru', role: 'Главный HR' },
  { id: '2', name: 'Смирнов Антон В.',    email: 'smirnov@factory.ru', role: 'HR-менеджер' },
];

interface HRSettingsCompanyProps {
  onBack: () => void;
}

const HRSettingsCompany = ({ onBack }: HRSettingsCompanyProps) => {
  const [companyName, setCompanyName] = useState('ПАО «МеталлЗавод»');
  const [address, setAddress]         = useState('г. Екатеринбург, ул. Промышленная, д. 14');
  const [shops, setShops]             = useState(['Цех №1', 'Цех №2', 'Цех №3', 'Цех №4', 'Склад']);
  const [newShop, setNewShop]         = useState('');
  const [saved, setSaved]             = useState(false);
  const nav = (s: Screen) => { if (s === 'hr-dashboard') onBack(); };

  const addShop = () => {
    if (newShop.trim()) {
      setShops(prev => [...prev, newShop.trim()]);
      setNewShop('');
    }
  };

  const removeShop = (idx: number) => setShops(prev => prev.filter((_, i) => i !== idx));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#0D0F14', fontFamily: 'Inter, sans-serif' }}>
      <HRSidebar activeScreen="hr-dashboard" onNavigate={nav} />

      <main style={{ flex: 1, marginLeft: 240, padding: 32 }}>
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: '#1A1D26', border: 'none', cursor: 'pointer' }}>
            <ArrowLeft size={20} color="#8B8FA8" />
          </button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>Настройки предприятия</h1>
            <p style={{ fontSize: 14, color: '#8B8FA8' }}>Основные данные и интеграции</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Левая колонка */}
          <div className="space-y-5">
            {/* Логотип */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
                Логотип предприятия
              </p>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(249,115,22,0.1)', border: '2px dashed rgba(249,115,22,0.3)' }}>
                  <span style={{ fontSize: 24, fontWeight: 900, color: '#F97316' }}>МЗ</span>
                </div>
                <div>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl mb-2"
                    style={{ background: '#232638', border: 'none', fontSize: 13, fontWeight: 600, color: '#E2E4EC', cursor: 'pointer' }}>
                    <Upload size={14} />
                    Загрузить логотип
                  </button>
                  <p style={{ fontSize: 11, color: '#4B4F63' }}>PNG, SVG · рекомендуется 256×256px</p>
                </div>
              </div>
            </div>

            {/* Основные данные */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
                Данные предприятия
              </p>
              <div className="space-y-4">
                <div>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Название</p>
                  <input value={companyName} onChange={e => setCompanyName(e.target.value)}
                    className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                </div>
                <div>
                  <p style={{ fontSize: 12, color: '#8B8FA8', marginBottom: 6 }}>Адрес</p>
                  <input value={address} onChange={e => setAddress(e.target.value)}
                    className="w-full rounded-xl px-4 outline-none"
                    style={{ height: 44, background: '#0F1119', border: '1px solid #232638', fontSize: 14, color: '#FFFFFF' }} />
                </div>
              </div>
            </div>

            {/* Цеха */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
                Подразделения ({shops.length})
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {shops.map((shop, i) => (
                  <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                    style={{ background: '#0F1119', border: '1px solid #232638' }}>
                    <span style={{ fontSize: 13, color: '#E2E4EC' }}>{shop}</span>
                    <button onClick={() => removeShop(i)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', marginLeft: 2 }}>
                      <X size={12} color="#4B4F63" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newShop}
                  onChange={e => setNewShop(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addShop()}
                  placeholder="Название подразделения..."
                  className="flex-1 rounded-xl px-4 outline-none"
                  style={{ height: 40, background: '#0F1119', border: '1px solid #232638', fontSize: 13, color: '#FFFFFF' }} />
                <button onClick={addShop}
                  className="w-10 h-10 flex items-center justify-center rounded-xl"
                  style={{ background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)', cursor: 'pointer' }}>
                  <Plus size={16} color="#F97316" />
                </button>
              </div>
            </div>
          </div>

          {/* Правая колонка */}
          <div className="space-y-5">
            {/* Интеграции */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 16 }}>
                Интеграции
              </p>
              <div className="space-y-3">
                {INTEGRATIONS.map(intg => (
                  <div key={intg.id} className="flex items-center justify-between py-3 px-4 rounded-xl"
                    style={{ background: '#0F1119', border: '1px solid #232638' }}>
                    <span style={{ fontSize: 14, fontWeight: 500, color: '#E2E4EC' }}>{intg.label}</span>
                    {intg.status === 'ok' ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={15} color="#1D9E75" />
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#1D9E75' }}>Подключено</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={15} color="#E24B4A" />
                        <span style={{ fontSize: 12, fontWeight: 600, color: '#E24B4A' }}>Ошибка</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* HR-администраторы */}
            <div className="rounded-2xl p-5" style={{ background: '#1A1D26', border: '1px solid #232638' }}>
              <div className="flex items-center justify-between mb-4">
                <p style={{ fontSize: 11, fontWeight: 600, color: '#4B4F63', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  HR-администраторы
                </p>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                  style={{ background: 'rgba(249,115,22,0.1)', border: 'none', fontSize: 12, fontWeight: 600, color: '#F97316', cursor: 'pointer' }}>
                  <Plus size={12} />
                  Добавить
                </button>
              </div>
              <div className="space-y-3">
                {HR_ADMINS.map(admin => (
                  <div key={admin.id} className="flex items-center justify-between py-3 px-4 rounded-xl"
                    style={{ background: '#0F1119', border: '1px solid #232638' }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#E2E4EC' }}>{admin.name}</p>
                      <p style={{ fontSize: 11, color: '#8B8FA8' }}>{admin.email} · {admin.role}</p>
                    </div>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                      <X size={14} color="#4B4F63" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={handleSave}
              className="w-full flex items-center justify-center gap-2 rounded-xl"
              style={{ height: 52, background: saved ? '#1D9E75' : '#F97316', border: 'none', fontSize: 15, fontWeight: 700, color: '#FFFFFF', cursor: 'pointer', transition: 'background 0.3s' }}>
              <CheckCircle2 size={18} />
              {saved ? 'Сохранено!' : 'Сохранить изменения'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HRSettingsCompany;
