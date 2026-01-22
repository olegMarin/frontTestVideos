'use client';

type TabType = 'all' | 'favorites' | 'add';

interface HeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-8 py-6" style={{ maxWidth: '1200px' }}>
        <div className="flex gap-8">
          <button
            onClick={() => onTabChange('all')}
            className={`py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'all'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Все фильмы
          </button>
          <button
            onClick={() => onTabChange('favorites')}
            className={`py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'favorites'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Избранное
          </button>
          <button
            onClick={() => onTabChange('add')}
            className={`py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'add'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            }`}
          >
            Добавить фильм
          </button>
        </div>
      </div>
    </div>
  );
}
