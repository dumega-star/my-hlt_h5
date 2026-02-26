import React, { useEffect, useState } from 'react';
import { getWalletSnapshot } from '../services/mock';
import { WalletSnapshot } from '../types/wallet';

const Wallet: React.FC = () => {
    const [snap, setSnap] = useState<WalletSnapshot | null>(null);
    const [flow] = useState(
        () => [
            { id: 'F20260122001', type: '出票扣款', orderId: 'O20260122001', amount: -98000 },
            { id: 'F20260122002', type: '充值', orderId: '-', amount: 500000 },
            { id: 'F20260122003', type: '退款入账', orderId: 'O20260111005', amount: 120000 },
        ]
    );

    useEffect(() => {
        setSnap(getWalletSnapshot());
    }, []);

    return (
        <div className="page page-wallet">
            <header className="page-header">
                <div className="title">钱包与结算中心</div>
                <div className="subtitle">账户总览 · 流水可追溯 · 对账友好</div>
            </header>

            {snap && (
                <section className="wallet-cards">
                    <div className="wallet-card">
                        <div className="label">预存款余额</div>
                        <div className="value">¥{(snap.preset / 100).toFixed(2)}</div>
                    </div>
                    <div className="wallet-card">
                        <div className="label">可用信用额</div>
                        <div className="value">¥{(snap.creditAvail / 100).toFixed(2)}</div>
                    </div>
                    <div className="wallet-card">
                        <div className="label">冻结金额</div>
                        <div className="value">¥{(snap.frozen / 100).toFixed(2)}</div>
                    </div>
                </section>
            )}

            <section className="flow">
                <div className="section-title">资金流水</div>
                <ul className="flow-list">
                    {flow.map((f) => (
                        <li key={f.id} className="flow-item">
                            <div className="left">
                                <div className="type">{f.type}</div>
                                <div className="ref">关联订单：{f.orderId}</div>
                            </div>
                            <div className={`amt ${f.amount >= 0 ? 'in' : 'out'}`}>{f.amount >= 0 ? '+' : ''}¥{(Math.abs(f.amount) / 100).toFixed(0)}</div>
                        </li>
                    ))}
                </ul>
                <div className="actions-row">
                    <button className="ghost">在线充值</button>
                    <button className="ghost">申请开票</button>
                    <button className="ghost">下载对账明细</button>
                </div>
            </section>
        </div>
    );
};

export default Wallet;
