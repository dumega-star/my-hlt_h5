import { Flight, Quote } from '../types/flight';
import { Order, OrderStatus } from '../types/order';
import { WalletSnapshot } from '../types/wallet';

export const getKpis = () => ({ sales: 1265000, profit: 235000, tickets: 42, balance: 880000 });

export const getNotices = () => [
    { id: 'n1', text: '有3条待处理的改签申请', type: 'warning' as const },
    { id: 'n2', text: '明日有5个临近起飞订单需提醒客户', type: 'info' as const },
    { id: 'n3', text: '东航部分航线政策调整，请关注最新返点', type: 'info' as const }
];

export const getPendingCounts = () => ({ changes: 3, upcoming: 5 });

export const getWalletSnapshot = (): WalletSnapshot => ({ preset: 3500000, creditAvail: 12000000, frozen: 150000 });

export const searchFlights = async (from: string, to: string, date: string): Promise<Flight[]> => {
    const base: Flight[] = [
        {
            id: 'MU5101',
            carrier: 'MU',
            flightNo: 'MU5101',
            from,
            to,
            depart: `${date} 07:30`,
            arrive: `${date} 09:45`,
            duration: 135,
            quotes: [
                { supplier: 'GDS-A', cabin: 'Y', price: 95000, policy: '退改中等', rebate: 0.05 },
                { supplier: '聚合-1', cabin: 'Y', price: 92000, policy: '退改宽松', rebate: 0.03 }
            ]
        },
        {
            id: 'CA1832',
            carrier: 'CA',
            flightNo: 'CA1832',
            from,
            to,
            depart: `${date} 10:15`,
            arrive: `${date} 12:30`,
            duration: 135,
            quotes: [
                { supplier: 'GDS-B', cabin: 'W', price: 88000, policy: '退改严格', rebate: 0.07 },
                { supplier: '直连-航司', cabin: 'Y', price: 99000, policy: '退改宽松', rebate: 0.02 }
            ]
        }
    ];
    await new Promise((r) => setTimeout(r, 400));
    return base;
};

export const feePreview = (orderId: string, action: 'refund' | 'change' | 'upgrade') => {
    // Simplified fee calculation for demo
    const airlineDeduct = 20000; // ¥200
    const serviceFee = action === 'upgrade' ? 15000 : 10000;
    const customerPay = airlineDeduct + serviceFee; // due from customer
    const agentProfit = serviceFee - 5000; // cost baseline
    return { airlineDeduct, customerPay, agentProfit };
};

export const listOrders = async (status?: OrderStatus): Promise<Order[]> => {
    const orders: Order[] = [
        {
            id: 'O20260122001',
            pnr: 'KJ782A',
            clientName: 'Google Inc.',
            pax: ['Zhang San', 'Li Si'],
            status: 'TICKETED',
            settlementPrice: 196000,
            paymentStatus: 'PAID',
            itineraryType: 'ROUND_TRIP',
            airline: 'MU',
            flightNo: 'MU5101',
            route: 'SHA - PEK',
            departureDate: '2026-01-23 08:00',
            supplierOfficeId: 'SHA001',
            agent: 'Mike',
            bookingTime: '2026-01-22 10:30:00',
            booker: 'Admin',
            receiptStatus: 'ISSUED',
            source: 'WEB',
            ticketNo: '781-2345678901'
        },
        {
            id: 'O20260122007',
            pnr: 'GD889K',
            clientName: 'Tencent',
            pax: ['Wang Wu'],
            status: 'PENDING',
            settlementPrice: 87000,
            paymentStatus: 'UNPAID',
            itineraryType: 'ONE_WAY',
            airline: 'CA',
            flightNo: 'CA1832',
            route: 'PEK - CTU',
            departureDate: '2026-01-24 14:00',
            supplierOfficeId: 'BJS002',
            agent: 'Sarah',
            bookingTime: '2026-01-22 11:15:00',
            booker: 'HR Dept',
            receiptStatus: 'NOT_ISSUED',
            source: 'APP',
        },
        {
            id: 'O20260122015',
            pnr: 'HM452P',
            clientName: 'ACME Corp',
            pax: ['Team Alpha', 'Team Beta'],
            status: 'CHANGING',
            settlementPrice: 560000,
            paymentStatus: 'PARTIAL',
            itineraryType: 'MULTI_City',
            airline: 'CZ',
            flightNo: 'CZ3001',
            route: 'SHA - SZX',
            departureDate: '2026-01-25 09:30',
            supplierOfficeId: 'SZX003',
            agent: 'Tom',
            bookingTime: '2026-01-22 09:00:00',
            booker: 'Manager',
            receiptStatus: 'ISSUED',
            source: 'API',
            ticketNo: '781-3456789012'
        }
    ];
    await new Promise((r) => setTimeout(r, 300));
    return status ? orders.filter((o) => o.status === status) : orders;
};

export const placeOrder = async (quote: Quote, paxNames: string[], pay: { preset: number; credit: number }) => {
    await new Promise((r) => setTimeout(r, 600));
    const ok = true;
    const orderId = 'O' + Date.now();
    const ticketNo = ok ? '781-' + Math.floor(1_000_000_000 + Math.random() * 9_000_000_000) : '';
    return { ok, orderId, ticketNo };
};
