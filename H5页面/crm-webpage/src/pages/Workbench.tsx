import React, { useEffect, useState } from 'react';
import { getKpis, getNotices, getPendingCounts, getWalletSnapshot } from '../services/mock';
import { WalletSnapshot } from '../types/wallet';

interface Props {
    onQuickNav: (tab: 'workbench' | 'flights' | 'orders' | 'wallet' | 'profile') => void;
}

const Workbench: React.FC<Props> = ({ onQuickNav }) => {
    const [kpis, setKpis] = useState<{ sales: number; profit: number; tickets: number; balance: number } | null>(null);
    const [notices, setNotices] = useState<Array<{ id: string; text: string; type: 'info' | 'warning' }>>([]);
    const [pending, setPending] = useState<{ changes: number; upcoming: number }>({ changes: 0, upcoming: 0 });
    const [wallet, setWallet] = useState<WalletSnapshot | null>(null);

    useEffect(() => {
        setKpis(getKpis());
        setNotices(getNotices());
        setPending(getPendingCounts());
        setWallet(getWalletSnapshot());
    }, []);

    return (
        <div className="page page-workbench">
            <header className="page-header">
                <div className="title">B2B航旅代理商移动工作台</div>
                <div className="subtitle">高效 · 安全 · 可控</div>
            </header>

            <section className="kpi-grid">
                <div className="kpi-card">
                    <div className="kpi-title">今日销售额</div>
                    <div className="kpi-value">¥{kpis ? (kpis.sales / 100).toFixed(2) : '--'}</div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-title">今日利润</div>
                    <div className="kpi-value kpi-positive">¥{kpis ? (kpis.profit / 100).toFixed(2) : '--'}</div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-title">出票张数</div>
                    <div className="kpi-value">{kpis ? kpis.tickets : '--'}</div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-title">账户可用</div>
                    <div className="kpi-value">¥{kpis ? (kpis.balance / 100).toFixed(2) : '--'}</div>
                </div>
            </section>

            <section className="quick-actions">
                <button className="qa-item" onClick={() => onQuickNav('flights')}>
                    <span className="qa-icon">✈️</span>
                    <span className="qa-text">查票</span>
                </button>
                <button className="qa-item" onClick={() => onQuickNav('orders')}>
                    <span className="qa-icon">📦</span>
                    <span className="qa-text">订单</span>
                </button>
                <button className="qa-item" onClick={() => onQuickNav('orders')}>
                    <span className="qa-icon">🔁</span>
                    <span className="qa-text">退改</span>
                </button>
                <button className="qa-item" onClick={() => onQuickNav('wallet')}>
                    <span className="qa-icon">💳</span>
                    <span className="qa-text">扫码收款</span>
                </button>
            </section>

            <section className="wallet-snapshot">
                <div className="section-title">钱包总览</div>
                {wallet && (
                    <div className="wallet-cards">
                        <div className="wallet-card">
                            <div className="label">预存款余额</div>
                            <div className="value">¥{(wallet.preset / 100).toFixed(2)}</div>
                        </div>
                        <div className="wallet-card">
                            <div className="label">可用信用额</div>
                            <div className="value">¥{(wallet.creditAvail / 100).toFixed(2)}</div>
                        </div>
                        <div className="wallet-card">
                            <div className="label">冻结金额</div>
                            <div className="value">¥{(wallet.frozen / 100).toFixed(2)}</div>
                        </div>
                    </div>
                )}
            </section>

            <section className="notices">
                <div className="section-title">
                    待办提醒
                    {(pending.changes + pending.upcoming) > 0 && <span className="badge">{pending.changes + pending.upcoming}</span>}
                </div>
                <ul className="notice-list">
                    {notices.map((n) => (
                        <li key={n.id} className={`notice-item ${n.type}`}>{n.text}</li>
                    ))}
                </ul>
            </section>

            <footer className="page-footer-tip">携程风格 · 移动端友好设计 · 关键操作直达</footer>
        </div>
    );
};

export default Workbench;
