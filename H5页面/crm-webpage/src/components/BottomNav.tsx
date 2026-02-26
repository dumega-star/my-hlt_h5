import React from 'react';

type TabKey = 'workbench' | 'flights' | 'orders' | 'wallet' | 'profile';

interface Props {
    active: TabKey;
    onChange: (tab: TabKey) => void;
}

const items: Array<{ key: TabKey; label: string; icon: string }> = [
    { key: 'workbench', label: '工作台', icon: '🏠' },
    { key: 'flights', label: '机票', icon: '✈️' },
    { key: 'orders', label: '订单', icon: '📦' },
    { key: 'wallet', label: '钱包', icon: '💰' },
    { key: 'profile', label: '我的', icon: '👤' }
];

const BottomNav: React.FC<Props> = ({ active, onChange }) => {
    return (
        <nav className="bottom-nav">
            {items.map((it) => (
                <button
                    key={it.key}
                    className={`bottom-nav-item ${active === it.key ? 'active' : ''}`}
                    onClick={() => onChange(it.key)}
                >
                    <span className="icon" aria-hidden>
                        {it.icon}
                    </span>
                    <span className="label">{it.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default BottomNav;
