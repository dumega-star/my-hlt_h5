import React, { useMemo, useState } from 'react';
import { Flight, Quote } from '../types/flight';
import { placeOrder, searchFlights } from '../services/mock';

interface Props {
    onNavigate?: (tab: 'workbench' | 'flights' | 'orders' | 'wallet' | 'profile') => void;
}

const recentPassengers = ['张三', '李四', '王五', '赵六'];

const Flights: React.FC<Props> = ({ onNavigate }) => {
    const [from, setFrom] = useState('SHA');
    const [to, setTo] = useState('PEK');
    const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<Flight[]>([]);
    const [error, setError] = useState<string | null>(null);

    const [booking, setBooking] = useState<null | { quote: Quote; pax: string[]; contact: string; payPreset: number; payCredit: number; placing: boolean; done?: { ok: boolean; orderId: string; ticketNo: string } }>(null);

    const canSearch = useMemo(() => from && to && date, [from, to, date]);

    const onSearch = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await searchFlights(from, to, date);
            setResults(data);
        } catch (e) {
            setError('查询失败，请稍后重试');
        } finally {
            setLoading(false);
        }
    };

    const startBooking = (q: Quote) => {
        // Default: enterprise wallet preferred. Simulate insufficient balance policy by auto-suggest split.
        const price = q.price;
        const presetTry = Math.min(price * 0.8, price); // try 80% preset
        const creditPart = Math.max(0, price - presetTry);
        setBooking({ quote: q, pax: [recentPassengers[0]], contact: '张三 138****5678', payPreset: Math.round(presetTry), payCredit: Math.round(creditPart), placing: false });
    };

    const doPlace = async () => {
        if (!booking) return;
        setBooking({ ...booking, placing: true });
        const res = await placeOrder(booking.quote, booking.pax, { preset: booking.payPreset, credit: booking.payCredit });
        setBooking({ ...booking, placing: false, done: res });
    };

    return (
        <div className="page page-flights">
            <header className="page-header">
                <div className="title">机票预订</div>
                <div className="subtitle">多供应商比价 · 极速预订</div>
            </header>

            <section className="flight-form">
                <div className="form-row">
                    <label>出发</label>
                    <input value={from} onChange={(e) => setFrom(e.target.value.toUpperCase())} placeholder="如 SHA" />
                    <button className="swap" onClick={() => { setFrom(to); setTo(from); }}>⇄</button>
                    <label>到达</label>
                    <input value={to} onChange={(e) => setTo(e.target.value.toUpperCase())} placeholder="如 PEK" />
                </div>
                <div className="form-row">
                    <label>日期</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <button className="primary" disabled={!canSearch || loading} onClick={onSearch}>{loading ? '查询中…' : '查询'}</button>
                {error && <div className="error-tip">{error}</div>}
            </section>

            <section className="flight-results">
                {results.map((f) => (
                    <div className="flight-card" key={f.id}>
                        <div className="row">
                            <div className="flight-basic">
                                <div className="fn">{f.flightNo}</div>
                                <div className="route">{f.from} → {f.to}</div>
                            </div>
                            <div className="times">
                                <div>{f.depart}</div>
                                <div>{f.arrive}</div>
                            </div>
                        </div>
                        <div className="quotes">
                            {f.quotes.map((q, idx) => (
                                <div className="quote" key={idx}>
                                    <div className="q-left">
                                        <div className="supplier">{q.supplier}</div>
                                        <div className="policy">{q.policy} · 返点{Math.round(q.rebate * 100)}%</div>
                                    </div>
                                    <div className="q-right">
                                        <div className="price">¥{(q.price / 100).toFixed(0)}</div>
                                        <button className="book-btn" onClick={() => startBooking(q)}>订</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </section>

            {booking && (
                <div className="drawer">
                    <div className="drawer-content">
                        {!booking.done ? (
                            <>
                                <div className="drawer-header">填写乘机人与支付</div>
                                <div className="drawer-body">
                                    <div className="form-row">
                                        <label>乘机人</label>
                                        <div className="chips">
                                            {recentPassengers.map((p) => (
                                                <button key={p} className={`chip ${booking.pax.includes(p) ? 'selected' : ''}`} onClick={() => {
                                                    const exists = booking.pax.includes(p);
                                                    const pax = exists ? booking.pax.filter((x) => x !== p) : [...booking.pax, p];
                                                    setBooking({ ...booking, pax });
                                                }}>{p}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <label>联系人</label>
                                        <input value={booking.contact} onChange={(e) => setBooking({ ...booking, contact: e.target.value })} />
                                    </div>
                                    <div className="form-row">
                                        <label>支付方式</label>
                                        <div className="pay-mix">
                                            <div className="pay-row">
                                                <span>预存款</span>
                                                <input type="number" value={booking.payPreset} onChange={(e) => setBooking({ ...booking, payPreset: Number(e.target.value) })} />
                                            </div>
                                            <div className="pay-row">
                                                <span>信用额</span>
                                                <input type="number" value={booking.payCredit} onChange={(e) => setBooking({ ...booking, payCredit: Number(e.target.value) })} />
                                            </div>
                                            <div className="hint">支持混合支付，总额需覆盖票面价（{(booking.quote.price / 100).toFixed(0)}元）</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="drawer-actions">
                                    <button className="ghost" onClick={() => setBooking(null)}>取消</button>
                                    <button className="primary" disabled={booking.placing || (booking.payCredit + booking.payPreset) < booking.quote.price} onClick={doPlace}>
                                        {booking.placing ? '出票中…' : '确认出票'}
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="drawer-header">出票成功</div>
                                <div className="drawer-body success">
                                    <div>订单号：{booking.done.orderId}</div>
                                    <div>
                                        票号：<span className="ticket">{booking.done.ticketNo}</span>
                                        <button className="copy" onClick={() => navigator.clipboard?.writeText(booking.done!.ticketNo)}>复制</button>
                                    </div>
                                </div>
                                <div className="drawer-actions">
                                    <button className="primary" onClick={() => { setBooking(null); onNavigate?.('orders'); }}>查看订单</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Flights;
