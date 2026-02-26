import React, { useEffect, useState } from 'react';
import { listOrders } from '../services/mock';
import { Order, OrderStatus } from '../types/order';

const Orders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    
    // Filter States
    const [showFilters, setShowFilters] = useState(false);
    const [filterData, setFilterData] = useState({
        bookingDateStart: '',
        bookingDateEnd: '',
        departDateStart: '',
        departDateEnd: '',
        keyword: '',
        domesticInternational: 'ALL',
        clientName: '',
        status: 'ALL',
        department: '',
        flightNo: '',
        pax: '',
        source: 'ALL',
        paymentStatus: 'ALL',
        route: '',
        receiptStatus: 'ALL',
        supplierOffice: ''
    });

    const load = async () => {
        setLoading(true);
        // In a real app, we'd pass all filterData to the API. 
        // Here we just mock fetching by status if distinct, otherwise fetch all.
        const statusParam = filterData.status !== 'ALL' ? (filterData.status as OrderStatus) : undefined;
        const list = await listOrders(statusParam);
        setOrders(list);
        setLoading(false);
    };

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterData.status]); // Simple trigger on status change for demo

    const handleFilterChange = (key: string, value: string) => {
        setFilterData(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="page page-orders">
            <header className="page-header">
                <div className="title">订单管理</div>
                <div className="subtitle">全渠道主要订单明细与状态跟踪</div>
            </header>

            {/* Filter Section */}
            <div className="card" style={{ marginBottom: 12 }}>
                <div 
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <span style={{ fontWeight: 600 }}>筛选查询</span>
                    <span style={{ color: '#1777ff' }}>{showFilters ? '收起' : '展开'}</span>
                </div>
                
                {showFilters && (
                    <div className="filter-grid" style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '10px' }}>
                        {/* 预订日期 */}
                        <div className="filter-item">
                            <label>预订日期起</label>
                            <input type="date" value={filterData.bookingDateStart} onChange={e => handleFilterChange('bookingDateStart', e.target.value)} />
                        </div>
                        <div className="filter-item">
                            <label>预订日期止</label>
                            <input type="date" value={filterData.bookingDateEnd} onChange={e => handleFilterChange('bookingDateEnd', e.target.value)} />
                        </div>

                         {/* 起飞日期 */}
                         <div className="filter-item">
                            <label>起飞日期起</label>
                            <input type="date" value={filterData.departDateStart} onChange={e => handleFilterChange('departDateStart', e.target.value)} />
                        </div>
                        <div className="filter-item">
                            <label>起飞日期止</label>
                            <input type="date" value={filterData.departDateEnd} onChange={e => handleFilterChange('departDateEnd', e.target.value)} />
                        </div>

                        {/* Keyword */}
                        <div className="filter-item">
                            <label>关键字查询</label>
                            <input type="text" placeholder="订单号/PNR" value={filterData.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} />
                        </div>

                        {/* Domestic/Intl */}
                        <div className="filter-item">
                            <label>国内/国际</label>
                            <select value={filterData.domesticInternational} onChange={e => handleFilterChange('domesticInternational', e.target.value)}>
                                <option value="ALL">全部</option>
                                <option value="DOM">国内</option>
                                <option value="INT">国际</option>
                            </select>
                        </div>

                        {/* Client Name */}
                        <div className="filter-item">
                            <label>客户名称</label>
                            <input type="text" value={filterData.clientName} onChange={e => handleFilterChange('clientName', e.target.value)} />
                        </div>

                        {/* Order Status */}
                        <div className="filter-item">
                            <label>订单状态</label>
                            <select value={filterData.status} onChange={e => handleFilterChange('status', e.target.value)}>
                                <option value="ALL">全部</option>
                                <option value="PENDING">待处理</option>
                                <option value="TICKETED">已出票</option>
                                <option value="CHANGING">改签中</option>
                                <option value="REFUNDING">退票中</option>
                                <option value="CANCELLED">已取消</option>
                            </select>
                        </div>

                        {/* Department */}
                        <div className="filter-item">
                            <label>订票部门</label>
                            <input type="text" value={filterData.department} onChange={e => handleFilterChange('department', e.target.value)} />
                        </div>

                        {/* Flight No */}
                        <div className="filter-item">
                            <label>航班号</label>
                            <input type="text" value={filterData.flightNo} onChange={e => handleFilterChange('flightNo', e.target.value)} />
                        </div>

                        {/* Pax */}
                        <div className="filter-item">
                            <label>乘机人</label>
                            <input type="text" value={filterData.pax} onChange={e => handleFilterChange('pax', e.target.value)} />
                        </div>

                         {/* Source */}
                         <div className="filter-item">
                            <label>订单来源</label>
                            <select value={filterData.source} onChange={e => handleFilterChange('source', e.target.value)}>
                                <option value="ALL">全部</option>
                                <option value="WEB">WEB</option>
                                <option value="APP">APP</option>
                                <option value="API">API</option>
                                <option value="OFFLINE">线下</option>
                            </select>
                        </div>

                        {/* Payment Status */}
                        <div className="filter-item">
                            <label>收款状态</label>
                            <select value={filterData.paymentStatus} onChange={e => handleFilterChange('paymentStatus', e.target.value)}>
                                <option value="ALL">全部</option>
                                <option value="UNPAID">未收款</option>
                                <option value="PARTIAL">部分收款</option>
                                <option value="PAID">已收款</option>
                            </select>
                        </div>

                        {/* Route */}
                        <div className="filter-item">
                            <label>航程</label>
                            <input type="text" placeholder="SHA-PEK" value={filterData.route} onChange={e => handleFilterChange('route', e.target.value)} />
                        </div>

                        {/* Receipt Status */}
                        <div className="filter-item">
                            <label>行程单状态</label>
                            <select value={filterData.receiptStatus} onChange={e => handleFilterChange('receiptStatus', e.target.value)}>
                                <option value="ALL">全部</option>
                                <option value="NOT_ISSUED">未打印</option>
                                <option value="ISSUED">已打印</option>
                                <option value="MAILED">已邮寄</option>
                            </select>
                        </div>

                        {/* Supplier */}
                        <div className="filter-item">
                            <label>供应商/OFFICE</label>
                            <input type="text" value={filterData.supplierOffice} onChange={e => handleFilterChange('supplierOffice', e.target.value)} />
                        </div>
                        
                        <div className="filter-actions" style={{ gridColumn: '1 / -1', marginTop: 10, display: 'flex', gap: 10 }}>
                            <button className="primary" onClick={load} style={{ flex: 1 }}>查询</button>
                            <button className="ghost" onClick={() => setFilterData(prev => ({ ...prev, keyword: '', status: 'ALL' }))} style={{ flex: 1 }}>重置</button>
                        </div>
                    </div>
                )}
            </div>

            {/* List Area */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: 12, borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between' }}>
                    <strong>订单列表</strong>
                    <span style={{ fontSize: 12, color: '#6b7280' }}>共 {orders.length} 条</span>
                </div>
                
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', minWidth: '1600px', borderCollapse: 'collapse', fontSize: '12px' }}>
                        <thead>
                            <tr style={{ background: '#f9fafb', color: '#6b7280', textAlign: 'left' }}>
                                <th style={thStyle}>订单编号</th>
                                <th style={thStyle}>客户名称</th>
                                <th style={thStyle}>PNR</th>
                                <th style={thStyle}>乘机人</th>
                                <th style={thStyle}>行程</th>
                                <th style={thStyle}>起飞日期</th>
                                <th style={thStyle}>航司/航班</th>
                                <th style={thStyle}>舱位/类型</th>
                                <th style={thStyle}>订单状态</th>
                                <th style={thStyle}>销售结算价</th>
                                <th style={thStyle}>收款状态</th>
                                <th style={thStyle}>供应商/OFFICE</th>
                                <th style={thStyle}>行程单</th>
                                <th style={thStyle}>来源</th>
                                <th style={thStyle}>预订时间</th>
                                <th style={thStyle}>预订人</th>
                                <th style={thStyle}>客服</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={17} style={{ padding: 20, textAlign: 'center' }}>加载中...</td></tr>
                            ) : orders.map(order => (
                                <tr key={order.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                                    <td style={tdStyle}>
                                        <div style={{ color: '#1777ff', fontWeight: 500 }}>{order.id}</div>
                                    </td>
                                    <td style={tdStyle}>{order.clientName}</td>
                                    <td style={tdStyle}><span style={{ fontFamily: 'monospace' }}>{order.pnr}</span></td>
                                    <td style={tdStyle}>
                                        {order.pax.map(p => <div key={p}>{p}</div>)}
                                    </td>
                                    <td style={tdStyle}>{order.route}</td>
                                    <td style={tdStyle}>{order.departureDate}</td>
                                    <td style={tdStyle}>{order.airline} {order.flightNo}</td>
                                    <td style={tdStyle}>{mapItineraryType(order.itineraryType)}</td>
                                    <td style={tdStyle}>
                                        <span className={`badge-status status-${order.status.toLowerCase()}`}>
                                            {mapStatus(order.status)}
                                        </span>
                                    </td>
                                    <td style={{ ...tdStyle, fontWeight: 600 }}>
                                        ¥{(order.settlementPrice / 100).toFixed(2)}
                                    </td>
                                    <td style={tdStyle}>
                                        <span style={{ color: order.paymentStatus === 'PAID' ? '#07c160' : '#ff9500' }}>
                                            {mapPayment(order.paymentStatus)}
                                        </span>
                                    </td>
                                    <td style={tdStyle}>{order.supplierOfficeId}</td>
                                    <td style={tdStyle}>{mapReceipt(order.receiptStatus)}</td>
                                    <td style={tdStyle}>{order.source}</td>
                                    <td style={tdStyle}>{order.bookingTime.split(' ')[0]}<br/>{order.bookingTime.split(' ')[1]}</td>
                                    <td style={tdStyle}>{order.booker}</td>
                                    <td style={tdStyle}>{order.agent}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <style>{`
                .filter-item { display: flex; flex-direction: column; gap: 4px; }
                .filter-item label { font-size: 11px; color: #6b7280; }
                .filter-item input, .filter-item select {
                    border: 1px solid #e5e7eb;
                    border-radius: 6px;
                    height: 32px;
                    padding: 0 8px;
                    font-size: 13px;
                    width: 100%;
                }
                .badge-status { padding: 2px 6px; border-radius: 4px; font-size: 11px; }
                .status-pending { background: #fff7ed; color: #c2410c; }
                .status-ticketed { background: #f0fdf4; color: #15803d; }
                .status-changing { background: #eff6ff; color: #1d4ed8; }
                .status-cancelled { background: #f3f4f6; color: #374151; }
            `}</style>
        </div>
    );
};

// Styles and Helpers
const thStyle: React.CSSProperties = { padding: '10px 8px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' };
const tdStyle: React.CSSProperties = { padding: '10px 8px', fontSize: '12px', color: '#374151' };

const mapStatus = (s: string) => {
    const m: Record<string, string> = { 'PENDING': '待处理', 'TICKETED': '已出票', 'CHANGING': '改签中', 'CANCELLED': '已取消', 'REFUNDING': '退票中' };
    return m[s] || s;
};
const mapPayment = (s: string) => {
    const m: Record<string, string> = { 'UNPAID': '未收款', 'PARTIAL': '部分收款', 'PAID': '已收款', 'REFUNDED': '已退款' };
    return m[s] || s;
};
const mapItineraryType = (s: string) => {
    const m: Record<string, string> = { 'ONE_WAY': '单程', 'ROUND_TRIP': '往返', 'MULTI_City': '多程' };
    return m[s] || s;
};
const mapReceipt = (s: string) => {
    const m: Record<string, string> = { 'NOT_ISSUED': '未开', 'ISSUED': '已开', 'MAILED': '已寄' };
    return m[s] || s;
};

export default Orders;
