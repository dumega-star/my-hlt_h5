import React, { useEffect, useMemo, useState } from 'react';
import Workbench from './pages/Workbench';
import Flights from './pages/Flights';
import Orders from './pages/Orders';
import Wallet from './pages/Wallet';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';

type TabKey = 'workbench' | 'flights' | 'orders' | 'wallet' | 'profile';

const tabTitle: Record<TabKey, string> = {
    workbench: '工作台',
    flights: '机票',
    orders: '订单',
    wallet: '钱包',
    profile: '我的'
};

const hashToTab = (hash: string): TabKey => {
    const key = (hash.replace('#', '') || 'workbench') as TabKey;
    return ['workbench', 'flights', 'orders', 'wallet', 'profile'].includes(key) ? key : 'workbench';
};

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabKey>(() => hashToTab(window.location.hash));

    useEffect(() => {
        const handler = () => setActiveTab(hashToTab(window.location.hash));
        window.addEventListener('hashchange', handler);
        return () => window.removeEventListener('hashchange', handler);
    }, []);

    useEffect(() => {
        document.title = `${tabTitle[activeTab]} · B2B航旅移动工作台`;
    }, [activeTab]);

    const content = useMemo(() => {
        switch (activeTab) {
            case 'flights':
                return <Flights onNavigate={(tab) => (window.location.hash = tab)} />;
            case 'orders':
                return <Orders />;
            case 'wallet':
                return <Wallet />;
            case 'profile':
                return <Profile />;
            case 'workbench':
            default:
                return <Workbench onQuickNav={(tab) => (window.location.hash = tab)} />;
        }
    }, [activeTab]);

    return (
        <div className="app app-mobile">
            <div className="app-content">{content}</div>
            <BottomNav active={activeTab} onChange={(k) => (window.location.hash = k)} />
        </div>
    );
};

export default App;
